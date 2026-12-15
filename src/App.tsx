import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { DAYS, GOAL, type StudyDay } from "./data/days";
import { Flashcards, ToReview, type Deck } from "./Flashcards";
import { HalfReview, NeedsReview, PeriodPanel, WordReview } from "./Review";
import { SyncSettings, useSyncBridge } from "./SyncSettings";
import { catalog, forgottenPinyins, halfPinyins, loadReview, saveReview, toggleMark, type ReviewResult } from "./lib/review";
import { scheduleSync, syncStatusLabel } from "./lib/sync";
import {
  MONTH_NAMES,
  WEEKDAYS,
  WEEKDAYS_LONG,
  dayLabel,
  indexDays,
  isoDate,
  monthCells,
  monthParts,
  monthSummary,
  monthSummaryText,
  shiftMonth,
  learnedWords,
  sentencesMade,
  studyStats,
  todayIso,
  WORD_GOAL,
  weekdayIndex,
} from "./lib/calendar";

// A tap that opens the dialog is followed, on some Android Chromes, by a
// second click on whatever now sits under the finger. On a short day that
// target is the scrim, so the dialog vanished at once. The shield swallows
// that ghost event. The timer is a second guard for anything that lands late.
const SHIELD_MS = 600;
const CLOSE_GUARD_MS = 800;
const SWIPE_PX = 48;

function toneClass(day: StudyDay | undefined): string {
  if (!day || day.count <= 0) return "";
  return day.count >= GOAL ? "is-met" : "is-under";
}

export default function App() {
  const byDate = useMemo(() => indexDays(DAYS), []);
  const words = useMemo(() => catalog(DAYS), []);
  const stats = useMemo(() => studyStats(DAYS), []);
  const learned = useMemo(() => learnedWords(DAYS), []);
  const learnedPct = (learned / WORD_GOAL) * 100;
  const sentenceTotal = useMemo(() => sentencesMade(DAYS), []);
  const today = useMemo(() => todayIso(), []);
  const [month, setMonth] = useState(stats.latestMonth);
  const [view, setView] = useState<"calendar" | "fresh" | "half" | "forgot" | "cards" | "settings">("calendar");
  const [cardDeck, setCardDeck] = useState<Deck | null>(null);
  const [focusDate, setFocusDate] = useState<string | null>(null);
  const [store, setStore] = useState(loadReview);
  const forgotten = useMemo(() => forgottenPinyins(store.marks), [store.marks]);
  const half = useMemo(() => halfPinyins(store.marks), [store.marks]);
  const [selected, setSelected] = useState<string | null>(null);
  const [shield, setShield] = useState(false);
  const openToken = useRef(0);
  const ignoreCloseUntil = useRef(0);
  const origin = useRef<{ x: number; y: number; id: number; captured: boolean } | null>(null);
  const lastSwipeAt = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const open = selected !== null;
  const { year, name } = monthParts(month);
  const cells = monthCells(month);
  const summary = monthSummary(DAYS, month);
  const selectedDay = selected ? byDate.get(selected) : undefined;

  useEffect(() => {
    if (!open) return;
    const token = openToken.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const shieldTimer = window.setTimeout(() => {
      if (openToken.current === token) setShield(false);
    }, SHIELD_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(shieldTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      restoreFocus.current?.focus();
    };
  }, [open, selected]);

  function mark(pinyin: string, result: ReviewResult) {
    setStore((current) => {
      const next = toggleMark(current, pinyin, result);
      saveReview(next);
      scheduleSync(next);
      return next;
    });
  }

  function copied(at: string) {
    setStore((current) => {
      const next = { ...current, lastCopiedAt: at };
      saveReview(next);
      return next;
    });
  }

  function openDay(iso: string) {
    if (performance.now() - lastSwipeAt.current < 500) return;
    restoreFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    ignoreCloseUntil.current = performance.now() + CLOSE_GUARD_MS;
    openToken.current += 1;
    setShield(true);
    setFocusDate(iso);
    setSelected(iso);
  }

  function closeIfSettled() {
    if (performance.now() < ignoreCloseUntil.current) return;
    setSelected(null);
  }

  function swallow(event: { preventDefault(): void; stopPropagation(): void }) {
    event.preventDefault();
    event.stopPropagation();
  }

  function goTo(next: string) {
    setMonth(next);
    setSelected(null);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (open || view !== "calendar") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    origin.current = { x: event.clientX, y: event.clientY, id: event.pointerId, captured: false };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const start = origin.current;
    if (!start || start.id !== event.pointerId || start.captured) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      event.currentTarget.setPointerCapture(event.pointerId);
      start.captured = true;
    }
  }

  function onPointerUp(event: ReactPointerEvent<HTMLElement>) {
    const start = origin.current;
    origin.current = null;
    if (!start || start.id !== event.pointerId || open) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) <= Math.abs(dy)) return;
    const now = performance.now();
    if (now - lastSwipeAt.current < 400) return;
    lastSwipeAt.current = now;
    // Finger moves right: next month. Finger moves left: previous month.
    setMonth((current) => shiftMonth(current, dx > 0 ? 1 : -1));
  }

  const sync = useSyncBridge(store, setStore);
  const selectedParts = selected ? monthParts(selected.slice(0, 7)) : null;
  const selectedWeekday = selected ? WEEKDAYS_LONG[weekdayIndex(selected)] : "";
  const selectedDayNumber = selected ? Number(selected.slice(8)) : 0;

  return (
    <>
      <main
        className="app"
        inert={open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          origin.current = null;
        }}
      >
        <div className="tab-row">
          <div className="view-tabs" role="tablist" aria-label="Views">
            <button type="button" className="nav-btn" role="tab" aria-selected={view === "calendar"} onClick={() => setView("calendar")}>
              Calendar
            </button>
            <button type="button" className="nav-btn" role="tab" aria-selected={view === "fresh"} onClick={() => setView("fresh")}>
              To review
            </button>
            <button type="button" className="nav-btn" role="tab" aria-selected={view === "half"} onClick={() => setView("half")}>
              Half remembered
            </button>
            <button type="button" className="nav-btn" role="tab" aria-selected={view === "forgot"} onClick={() => setView("forgot")}>
              Forgot
            </button>
            <button
              type="button"
              className="nav-btn"
              role="tab"
              aria-selected={view === "cards"}
              onClick={() => {
                setCardDeck(null);
                setView("cards");
              }}
            >
              Flashcards
            </button>
          </div>
          <button
            type="button"
            className={view === "settings" ? "gear is-on" : "gear"}
            aria-label="Sync settings"
            aria-pressed={view === "settings"}
            onClick={() => setView("settings")}
          >
            ⚙
          </button>
        </div>
        <p className="sync-status">{syncStatusLabel(sync.status)}</p>
        {view === "fresh" ? (
          <ToReview
            words={words}
            store={store}
            onMark={mark}
            onStudy={() => {
              setCardDeck("fresh");
              setView("cards");
            }}
          />
        ) : view === "half" ? (
          <HalfReview
            words={words}
            store={store}
            onMark={mark}
            onStudy={() => {
              setCardDeck("half");
              setView("cards");
            }}
          />
        ) : view === "forgot" ? (
          <NeedsReview words={words} store={store} onMark={mark} onCopied={copied} />
        ) : view === "cards" ? (
          <Flashcards words={words} store={store} onMark={mark} initialDeck={cardDeck} />
        ) : view === "settings" ? (
          <SyncSettings />
        ) : (
          <>
        <div className="goal-row">
          <section className="goal" aria-label="Progress toward 1,000 words">
            <div className="goal-head">
              <p className="goal-count">
                <span>{learned.toLocaleString("en-US")}</span> / {WORD_GOAL.toLocaleString("en-US")} words
              </p>
              <p className="goal-pct">{learnedPct.toFixed(1)}%</p>
            </div>
            <div
              className="goal-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={WORD_GOAL}
              aria-valuenow={learned}
              aria-valuetext={`${learned.toLocaleString("en-US")} of ${WORD_GOAL.toLocaleString("en-US")} words, ${learnedPct.toFixed(1)} percent`}
            >
              <span className="goal-fill" style={{ width: `${Math.min(100, learnedPct)}%` }} />
              {[250, 500, 750].map((mark) => (
                <span key={mark} className="goal-tick" style={{ left: `${(mark / WORD_GOAL) * 100}%` }} />
              ))}
            </div>
          </section>
          <section className="goal-sentences" aria-label="Sentences made">
            <p className="goal-count">
              <span>{sentenceTotal.toLocaleString("en-US")}</span>
            </p>
            <p className="goal-sentences-label">Sentences made</p>
            <p className="goal-caption">Since Dec 12, including roleplay</p>
          </section>
        </div>
        <div className="month-head">
          <div>
            <h1 className="month-title">
              {name} <span className="year">{year}</span>
            </h1>
            <p className="month-line">{monthSummaryText(summary.words, summary.days)}</p>
          </div>
          <div className="nav" role="group" aria-label="Months">
            <button type="button" className="nav-btn" onClick={() => goTo(shiftMonth(month, -1))}>
              Prev
            </button>
            <button type="button" className="nav-btn" onClick={() => goTo(shiftMonth(month, 1))}>
              Next
            </button>
            <button
              type="button"
              className="nav-btn"
              disabled={month === stats.latestMonth}
              onClick={() => goTo(stats.latestMonth)}
            >
              Latest
            </button>
          </div>
        </div>

        <div className="grid" aria-label={`${name} ${year}`}>
          {WEEKDAYS.map((weekday) => (
            <div key={weekday} className="weekday" aria-hidden="true">
              {weekday}
            </div>
          ))}
          {cells.map((dayNumber, index) => {
            if (dayNumber === null) return <div key={`empty-${index}`} className="cell-empty" />;
            const iso = isoDate(month, dayNumber);
            const record = byDate.get(iso);
            const tone = toneClass(record);
            const isToday = iso === today;
            const isSelected = open && selected === iso;
            const hasForgot = !!record?.words.some((word) => forgotten.has(word.pinyin));
            const hasHalf = !!record?.words.some((word) => half.has(word.pinyin));
            const marks = [hasHalf ? "half remembered words" : "", hasForgot ? "forgotten words" : ""].filter(Boolean);
            return (
              <button
                key={iso}
                type="button"
                className={["day", tone, isSelected ? "is-selected" : ""].filter(Boolean).join(" ")}
                aria-pressed={isSelected}
                aria-label={`${dayLabel(iso, today, record ? record.count : null)}${marks.length ? `, ${marks.join(", ")}` : ""}`}
                data-date={iso}
                onClick={() => openDay(iso)}
              >
                <span className={isToday ? "date is-today" : "date"}>{dayNumber}</span>
                {record && record.count > 0 ? <span className="count">{record.count}</span> : null}
                {hasForgot ? <span className="forgot-dot" aria-hidden="true" /> : null}
                {hasHalf ? <span className={hasForgot ? "half-dot with-forgot" : "half-dot"} aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>

        <PeriodPanel
          anchor={focusDate ?? today}
          monthKey={month}
          year={year}
          marks={store.marks}
        />

        <div className="legend">
          <div className="legend-item">
            <span className="swatch met" aria-hidden="true" />
            {GOAL} or more
          </div>
          <div className="legend-item">
            <span className="swatch under" aria-hidden="true" />
            1–{GOAL - 1}
          </div>
          <div className="legend-item">
            <span className="today-mark" aria-hidden="true">
              2
            </span>
            Today
          </div>
          <div className="legend-item">
            <span className="half-dot legend-dot" aria-hidden="true" />
            Half remembered
          </div>
          <div className="legend-item">
            <span className="forgot-dot legend-dot" aria-hidden="true" />
            Forgot
          </div>
        </div>
        <p className="hint">Swipe right for the next month, left for the previous.</p>

        <section className="stats" aria-label="All months">
          <div className="stat">
            <div className="stat-label">Words, all time</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Study days</div>
            <div className="stat-value">{stats.days}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Days at {GOAL}</div>
            <div className="stat-value">{stats.greens}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Current streak</div>
            <div className="stat-value">{stats.streak}</div>
          </div>
        </section>
          </>
        )}
      </main>

      {open && selected && selectedParts ? (
        <div className="overlay">
          <div className="scrim" onClick={closeIfSettled} />
          <div className="dialog-slot">
            <div
              className="dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="day-title"
              tabIndex={-1}
              ref={dialogRef}
            >
              <div className="dialog-head">
                <h2 id="day-title">
                  {selectedWeekday} {selectedDayNumber} {MONTH_NAMES[selectedParts.month - 1]}{" "}
                  <span className="year">{selectedParts.year}</span>
                </h2>
                <button type="button" className="close" aria-label="Close" onClick={closeIfSettled}>
                  ×
                </button>
              </div>
              <div className="dialog-body">
                <div className="tally">
                  <span className={["tally-num", toneClass(selectedDay)].filter(Boolean).join(" ")}>
                    {selectedDay ? selectedDay.count : 0}
                  </span>
                  <span className="tally-of">of {GOAL} words</span>
                </div>
                {selectedDay && typeof selectedDay.totalSentences === "number" ? (
                  <p className="sentence-tally">
                    {selectedDay.totalSentences === 1
                      ? "1 sentence made that day"
                      : `${selectedDay.totalSentences} sentences made that day`}
                  </p>
                ) : null}
                {selectedDay ? (
                  <>
                    <p className="summary">{selectedDay.summary}</p>
                    {selectedDay.grammar.length > 0 ? (
                      <>
                        <div className="block-label">Grammar & phrases</div>
                        <ul className="grammar">
                          {selectedDay.grammar.map((line, index) => (
                            <li key={`${line}-${index}`}>{line}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    {selectedDay.words.length > 0 ? (
                      <>
                        <div className="block-label">
                          {selectedDay.words.length === 1 ? "1 word" : `${selectedDay.words.length} words`}
                        </div>
                        <ul className="words">
                          {selectedDay.words.map((word, index) => (
                            <WordReview
                              key={`${word.pinyin}-${index}`}
                              pinyin={word.pinyin}
                              meaning={word.meaning}
                              store={store}
                              onMark={mark}
                            />
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </>
                ) : (
                  <p className="empty">No study logged for this day.</p>
                )}
              </div>
            </div>
          </div>
          {shield ? (
            <div className="shield" aria-hidden="true" onClick={swallow} onPointerUp={swallow} onTouchEnd={swallow} />
          ) : null}
        </div>
      ) : null}
    </>
  );
}
