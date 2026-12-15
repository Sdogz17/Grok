/**
 * Study log. Append one object to DAYS to record a day.
 *
 * date     YYYY-MM-DD
 * count    Words for that day, shown on the calendar. This is the number you
 *          decide. It does not have to equal words.length.
 * summary  What the session was.
 * grammar  Phrases and notes. Use [] when there are none.
 * words    Pinyin with tone marks, plus a short meaning. No Chinese characters.
 *          Optional example: { pinyin, english } for flashcards.
 * totalSentences
 *          Optional. Every Mandarin sentence built that day, roleplay
 *          included. Separate from count.
 *
 * GOAL is the daily target. A day at or above it is green. A day from 1 up to
 * the target is ochre. A missing day is empty.
 */
export type Example = { pinyin: string; english: string };
export type Word = { pinyin: string; meaning: string; example?: Example };
export type StudyDay = {
  date: string;
  count: number;
  summary: string;
  grammar: string[];
  words: Word[];
  totalSentences?: number;
};

export const GOAL = 10;

/**
 * Learned words that are not written in DAYS.
 * Unique pinyin in this file is 188. The running total is 207.
 */
export const UNLOGGED_LEARNED_WORDS = 19;

export const WORD_GOAL = 1000;

export const DAYS: StudyDay[] = [
  {
    date: "2026-10-13",
    count: 45,
    summary: "About 45 words: 15 from an Alexander Wang video and about 30 from a business chat role-play about running a stock-trading company and leading marketing.",
    grammar: [
      "Add hěn before adjectives so they don't sound flat",
      "X yǐqián for 'before' in time, e.g. Wǒ kāi gōngsī yǐqián, wǒ chǎogǔ",
      "duì wǒ lái shuō goes at the start of the sentence",
      "Word order with duì: Wǒ duì yíngxiāo yǒu xìngqù",
      "Casual phrasing over formal: yǒu, not yōngyǒu",
    ],
    words: [
      { pinyin: "tóngyì", meaning: "agree", example: { pinyin: "Wǒ tóngyì nǐ de jìhuà.", english: "I agree with your plan." } },
      { pinyin: "shōugòu", meaning: "acquire (a company)", example: { pinyin: "Wǒmen xiǎng shōugòu nà jiā gōngsī.", english: "We want to acquire that company." } },
      { pinyin: "zhuànqián", meaning: "make money", example: { pinyin: "Tā zhuànqián hěn kuài.", english: "He makes money quickly." } },
      { pinyin: "hái méiyǒu", meaning: "not yet", example: { pinyin: "Wǒ hái méiyǒu chī fàn.", english: "I have not eaten yet." } },
      { pinyin: "zhǎodào", meaning: "found", example: { pinyin: "Wǒ zhǎodào nǐ de yàoshi le.", english: "I found your keys." } },
      { pinyin: "zhǎngdà", meaning: "grow up", example: { pinyin: "Wǒ zài Àodàlìyà zhǎngdà.", english: "I grew up in Australia." } },
      { pinyin: "jìnqī", meaning: "recently", example: { pinyin: "Jìnqī wǒ hěn máng.", english: "I have been busy lately." } },
      { pinyin: "chénggōng", meaning: "success", example: { pinyin: "Zhège xiàngmù hěn chénggōng.", english: "This project is a success." } },
      { pinyin: "chéngjiù", meaning: "achievement", example: { pinyin: "Zhè shì nǐ de chéngjiù.", english: "This is your achievement." } },
      { pinyin: "máng", meaning: "busy", example: { pinyin: "Jīntiān wǒ tài máng le.", english: "I am too busy today." } },
      { pinyin: "qián", meaning: "before, in front", example: { pinyin: "Wǒ zhàn zài mén qián děng nǐ.", english: "I'll wait for you in front of the door." } },
      { pinyin: "liànxí", meaning: "practice", example: { pinyin: "Wǒ měi tiān liànxí pīnyīn.", english: "I practice pinyin every day." } },
      { pinyin: "biànchéng", meaning: "become", example: { pinyin: "Xiǎo gōngsī biànchéng dà gōngsī le.", english: "The small company became a big one." } },
      { pinyin: "núlì vs nǔlì", meaning: "slave vs work hard", example: { pinyin: "Nǔlì shì work hard, bú shì núlì.", english: "Nǔlì means work hard, not slave." } },
      { pinyin: "tiàoguò", meaning: "skip", example: { pinyin: "Wǒmen tiàoguò zhè ge wèntí ba.", english: "Let's skip this issue." } },
      { pinyin: "zhòngyào", meaning: "important", example: { pinyin: "Kèhù duì wǒmen hěn zhòngyào.", english: "The client is important to us." } },
      { pinyin: "màoyì", meaning: "trade (goods, import-export)", example: { pinyin: "Wǒmen zuò màoyì, mài dào guówài.", english: "We do trade and sell overseas." } },
      { pinyin: "rúguǒ", meaning: "if", example: { pinyin: "Rúguǒ nǐ lái, jiù gěi wǒ dǎ diànhuà.", english: "If you come, call me." } },
      { pinyin: "kěyǐ", meaning: "can", example: { pinyin: "Nǐ kěyǐ xiān kàn kan.", english: "You can look first." } },
      { pinyin: "yíngxiāo", meaning: "marketing", example: { pinyin: "Wǒ gěi lǎobǎn zuò yíngxiāo.", english: "I do marketing for the boss." } },
      { pinyin: "xiàngmù", meaning: "project", example: { pinyin: "Zhège xiàngmù xià ge yuè kāishǐ.", english: "This project starts next month." } },
      { pinyin: "qù", meaning: "go", example: { pinyin: "Wǒ míngtiān qù gōngsī.", english: "I am going to the office tomorrow." } },
      { pinyin: "shāngdiàn", meaning: "store", example: { pinyin: "Shāngdiàn wǎnshang cái guān mén.", english: "The store only closes at night." } },
      { pinyin: "mǎi", meaning: "buy", example: { pinyin: "Wǒ xiǎng mǎi yì bēi kāfēi.", english: "I want to buy a coffee." } },
      { pinyin: "lǎopó", meaning: "wife", example: { pinyin: "Wǒ lǎopó jīntiān hěn lèi.", english: "My wife is tired today." } },
      { pinyin: "zuì hǎo", meaning: "best", example: { pinyin: "Zhè shì zuì hǎo de bànfǎ.", english: "This is the best way." } },
      { pinyin: "xūyào", meaning: "need", example: { pinyin: "Wǒmen xūyào gèng duō shíjiān.", english: "We need more time." } },
      { pinyin: "yào", meaning: "want, need (casual)", example: { pinyin: "Nǐ yào kāfēi ma?", english: "Do you want coffee?" } },
      { pinyin: "kěnéng", meaning: "might, maybe", example: { pinyin: "Tā kěnéng míngtiān cái lái.", english: "He might not come until tomorrow." } },
      { pinyin: "duì wǒ lái shuō", meaning: "for me, in my opinion", example: { pinyin: "Duì wǒ lái shuō, zhè ge kèhù zuì zhòngyào.", english: "For me, this client matters most." } },
      { pinyin: "jiāoyì", meaning: "trading (stocks)", example: { pinyin: "Jīntiān de jiāoyì hěn duō.", english: "There is a lot of trading today." } },
      { pinyin: "gǔpiào", meaning: "stocks", example: { pinyin: "Wǒ bù chǎo gǔpiào.", english: "I don't trade stocks." } },
      { pinyin: "chǎogǔ", meaning: "trade stocks (casual)", example: { pinyin: "Tā wǎnshang zài jiā chǎogǔ.", english: "He trades stocks at home at night." } },
      { pinyin: "wǒmen", meaning: "we", example: { pinyin: "Wǒmen yìqǐ kāi huì ba.", english: "Let's have the meeting together." } },
      { pinyin: "jǐ diǎn", meaning: "what time", example: { pinyin: "Nǐ jǐ diǎn xià bān?", english: "What time do you finish work?" } },
      { pinyin: "zǒu", meaning: "leave, go", example: { pinyin: "Wǒ xiān zǒu le.", english: "I'm heading out." } },
      { pinyin: "xiànzài", meaning: "now", example: { pinyin: "Xiànzài wǒmen kāi huì.", english: "We are meeting now." } },
      { pinyin: "xiǎng", meaning: "want, think", example: { pinyin: "Wǒ xiǎng xiūxi yíxià.", english: "I want to rest a bit." } },
      { pinyin: "ná / dào", meaning: "take in hand / arrive, to", example: { pinyin: "Wǒ ná bēi kāfēi, ránhòu dào gōngsī.", english: "I grab a coffee, then I arrive at the office." } },
      { pinyin: "ràng", meaning: "make, let", example: { pinyin: "Lǎobǎn ràng wǒ zài zuò yí cì.", english: "The boss wants me to do it again." } },
      { pinyin: "kāixīn", meaning: "happy", example: { pinyin: "Tīngdào zhège xiāoxi wǒ hěn kāixīn.", english: "I am happy to hear this news." } },
      { pinyin: "gōngsī", meaning: "company", example: { pinyin: "Wǒmen gōngsī zài Mòěrběn.", english: "Our company is in Melbourne." } },
      { pinyin: "bāng", meaning: "help", example: { pinyin: "Nǐ kěyǐ bāng wǒ ma?", english: "Can you help me?" } },
      { pinyin: "Zhōngguó", meaning: "China", example: { pinyin: "Wǒ qùnián qù le Zhōngguó.", english: "I went to China last year." } },
      { pinyin: "Nǐ juéde ne? / zěnme yàng", meaning: "What do you think? / how about it", example: { pinyin: "Nǐ juéde ne? Zhège fāng'àn zěnme yàng?", english: "What do you think? How is this plan?" } },
      { pinyin: "fùzé", meaning: "be in charge of", example: { pinyin: "Wǒ fùzé yíngxiāo.", english: "I am in charge of marketing." } },
      { pinyin: "guǎn", meaning: "manage (casual)", example: { pinyin: "Shéi guǎn zhège tuánduì?", english: "Who manages this team?" } },
      { pinyin: "xìngqù", meaning: "interest", example: { pinyin: "Wǒ duì shèjì yǒu xìngqù.", english: "I am interested in design." } },
      { pinyin: "yǐqián", meaning: "before (in time)", example: { pinyin: "Yǐqián wǒ zhù zài Xīní.", english: "I used to live in Sydney." } },
    ],
  },
  {
    date: "2026-10-14",
    count: 14,
    summary: "Talked about customizable AI agents and comparing ideas and brands.",
    grammar: [
      "kě works like -able: kě dìngzhì de",
      "gēn for 'with': Wǒ xiǎng gēn nǐ liáo liáo yíngxiāo",
      "Repeating a verb makes it softer: liáo liáo, kàn kàn",
    ],
    words: [
      { pinyin: "kě dìngzhì de", meaning: "customizable", example: { pinyin: "Zhège chǎnpǐn shì kě dìngzhì de.", english: "This product is customizable." } },
      { pinyin: "dìngzhì", meaning: "customize", example: { pinyin: "Kèhù xiǎng dìngzhì yí ge yèmiàn.", english: "The client wants to customize a page." } },
      { pinyin: "zhìnéngtǐ", meaning: "AI agent", example: { pinyin: "Zhège zhìnéngtǐ kěyǐ bāng nǐ xiě yóujiàn.", english: "This AI agent can help you write email." } },
      { pinyin: "wèi", meaning: "for", example: { pinyin: "Wǒ wèi kèhù zuò le yí ge fāng'àn.", english: "I made a plan for the client." } },
      { pinyin: "měi ge rén", meaning: "every person", example: { pinyin: "Měi ge rén dōu yǒu zìjǐ de xiǎngfǎ.", english: "Everyone has their own idea." } },
      { pinyin: "yíyàng", meaning: "same", example: { pinyin: "Wǒmen de mùbiāo shì yíyàng de.", english: "Our goals are the same." } },
      { pinyin: "bù yíyàng", meaning: "different (casual)", example: { pinyin: "Zhè liǎng ge fāng'àn bù yíyàng.", english: "These two plans are different." } },
      { pinyin: "bù tóng", meaning: "different (formal)", example: { pinyin: "Tāmen yǒu bù tóng de yāoqiú.", english: "They have different requirements." } },
      { pinyin: "xiǎngfǎ", meaning: "way of thinking, idea", example: { pinyin: "Nǐ de xiǎngfǎ hěn hǎo.", english: "Your idea is good." } },
      { pinyin: "liǎng ge", meaning: "two of", example: { pinyin: "Wǒ yǒu liǎng ge huì.", english: "I have two meetings." } },
      { pinyin: "pǐnpái", meaning: "brand", example: { pinyin: "Zhège pǐnpái hěn yǒu míng.", english: "This brand is well known." } },
      { pinyin: "gēn", meaning: "with", example: { pinyin: "Wǒ gēn kāifā rényuán yǒu tóngyàng de wèntí.", english: "I have the same problem as the developers." } },
      { pinyin: "liáo / liáo liáo", meaning: "chat", example: { pinyin: "Wǒmen liáo liáo zhège kèhù ba.", english: "Let's chat about this client." } },
      { pinyin: "qù dào", meaning: "go to, get to (a place)", example: { pinyin: "Nǐ zěnme qù dào gōngsī?", english: "How do you get to the office?" } },
    ],
  },
  {
    date: "2026-10-15",
    count: 5,
    summary: "Mined vocab from a Mandarin product meeting about the trading app's sell-early feature, which became the master 100-word study list. Broke down tíqián mài chū and dìngdān.",
    grammar: ["Tone contrast: mài (sell, 4th tone) vs mǎi (buy, 3rd tone)"],
    words: [
      { pinyin: "tíqián mài chū", meaning: "sell early (tí = lift, qián = before; mài = sell, chū = out)", example: { pinyin: "Yǒu rén tíqián mài chū le gǔpiào.", english: "Someone sold the stock early." } },
      { pinyin: "dìngdān", meaning: "order (dìng = place, dān = slip)", example: { pinyin: "Kèhù de dìngdān yǐjīng dào le.", english: "The client's order has arrived." } },
      { pinyin: "bú yòng", meaning: "no need to", example: { pinyin: "Bú yòng jí, wǒmen hái yǒu shíjiān.", english: "No need to rush, we still have time." } },
      { pinyin: "wèile", meaning: "for, in order to", example: { pinyin: "Wèile kèhù, wǒmen zài zuò yí cì.", english: "For the client, we'll do it once more." } },
      { pinyin: "qíyú", meaning: "the rest", example: { pinyin: "Qíyú de shì míngtiān zài shuō.", english: "We'll talk about the rest tomorrow." } },
    ],
  },
  {
    date: "2026-10-16",
    count: 4,
    summary: "Everyday words for forgetting things, attention, and bad moments.",
    grammar: [],
    words: [
      { pinyin: "wàng", meaning: "forget", example: { pinyin: "Wǒ wàng le nǐ de míngzi.", english: "I forgot your name." } },
      { pinyin: "zāogāo", meaning: "terrible", example: { pinyin: "Zāogāo, wǒ wàng le kāi huì.", english: "Oh no, I forgot the meeting." } },
      { pinyin: "zhùyìlì", meaning: "attention", example: { pinyin: "Kāi huì de shíhou wǒ de zhùyìlì bù gòu.", english: "I don't have enough attention in meetings." } },
      { pinyin: "dàshēng", meaning: "loud, loudly", example: { pinyin: "Nǐ kěyǐ dàshēng yìdiǎn ma?", english: "Can you speak a bit louder?" } },
    ],
  },
  {
    date: "2026-10-18",
    count: 6,
    summary: "The chǎn word family, tied to product work (a feature having a good effect).",
    grammar: ["chǎn for producing physical things vs chǎnshēng for producing a result or effect"],
    words: [
      { pinyin: "chǎn", meaning: "produce, yield", example: { pinyin: "Zhè kuài dì chǎn shénme?", english: "What does this land produce?" } },
      { pinyin: "shēngchǎn", meaning: "manufacture", example: { pinyin: "Wǒmen zài Zhōngguó shēngchǎn.", english: "We manufacture in China." } },
      { pinyin: "chǎnliàng", meaning: "output", example: { pinyin: "Zhège yuè de chǎnliàng hěn gāo.", english: "Output is high this month." } },
      { pinyin: "chǎnshēng", meaning: "produce (a result or effect)", example: { pinyin: "Zhège juédìng huì chǎnshēng shénme xiàoguǒ?", english: "What effect will this decision have?" } },
      { pinyin: "chǎnpǐn", meaning: "product", example: { pinyin: "Xīn chǎnpǐn xià ge yuè shàngxiàn.", english: "The new product launches next month." } },
      { pinyin: "xiàoguǒ", meaning: "effect, result", example: { pinyin: "Guǎnggào de xiàoguǒ hěn hǎo.", english: "The ad is working well." } },
    ],
  },
  {
    date: "2026-10-20",
    count: 5,
    summary: "Alternated work and everyday words, then started journaling in pinyin about how your environment shapes your productivity.",
    grammar: ["rúguǒ...jiù (if...then)", "méi bànfǎ (can't, casual)"],
    words: [
      { pinyin: "quánjú", meaning: "global (quán = whole, jú = scope)", example: { pinyin: "Wǒmen yào kàn quánjú, bú shì zhǐ kàn yí ge shù.", english: "We should look at the whole picture, not one number." } },
      { pinyin: "luójí", meaning: "logic", example: { pinyin: "Nǐ de luójí shì duì de.", english: "Your logic is right." } },
      { pinyin: "huánjìng", meaning: "environment", example: { pinyin: "Gōngzuò huánjìng huì yǐngxiǎng xiàolǜ.", english: "The work environment affects how productive you are." } },
      { pinyin: "xiàolǜ", meaning: "efficiency (yǒu xiàolǜ = productive)", example: { pinyin: "Wǒ jīntiān xiàolǜ hěn gāo.", english: "I was very productive today." } },
      { pinyin: "yǐngxiǎng", meaning: "affect, influence", example: { pinyin: "Shuìmián huì yǐngxiǎng nǐ de gōngzuò.", english: "Sleep affects your work." } },
    ],
  },
  {
    date: "2026-11-01",
    count: 1,
    summary: "Asked about yìsi from 'Wǒ lǐjiě nǐ de yìsi'.",
    grammar: ["shénme yìsi (what do you mean)", "bù hǎo yìsi (sorry, excuse me)"],
    words: [{ pinyin: "yìsi", meaning: "meaning (yì = idea, sī = think)", example: { pinyin: "Wǒ bù míngbai nǐ de yìsi.", english: "I don't get what you mean." } }],
  },
  {
    date: "2026-11-02",
    count: 4,
    summary: "'How would you say' practice: showing something, ideas vs plans, and being clear. Built 'Wǒ yǒu yí ge zhǔyi, wǒmen qù chī fàn ba' and 'Wǒmen de jìhuà hěn míngquè'.",
    grammar: [
      "gěi nǐ kàn (casual 'show you') vs zhǎnshì (formal display)",
      "jìhuà (a laid-out plan) vs zhǔyi (a quick idea)",
      "míngquè (clear, explicit) vs qīngchu (everyday 'clear')",
      "ba for 'let's': wǒmen qù chī fàn ba",
      "yī becomes yí before ge: yí ge zhǔyi",
      "bú cuò (pretty good)",
    ],
    words: [
      { pinyin: "zhǎnshì", meaning: "showcase, display (casual: gěi nǐ kàn)", example: { pinyin: "Míngtiān wǒ gěi kèhù zhǎnshì xīn chǎnpǐn.", english: "Tomorrow I'll show the client the new product." } },
      { pinyin: "zhǔyi", meaning: "idea", example: { pinyin: "Wǒ yǒu yí ge zhǔyi, wǒmen xiān shìshi.", english: "I have an idea, let's try it first." } },
      { pinyin: "jìhuà", meaning: "plan (vs zhǔyi, a quick idea)", example: { pinyin: "Zhège jìhuà hái méi zuò wán.", english: "This plan is not finished yet." } },
      { pinyin: "míngquè", meaning: "clear, explicit (everyday: qīngchu)", example: { pinyin: "Qǐng nǐ shuō de gèng míngquè.", english: "Please say it more clearly." } },
    ],
  },
  {
    date: "2026-11-04",
    count: 1,
    summary: "Diary-style practice about losing weight, work direction and plans. Built 'Wǒ jiǎnféi le'.",
    grammar: [
      "zài + verb (currently doing) vs le (change or done): wǒ zài jiǎnféi vs wǒ jiǎnféi le",
      "verb + fǎ (way of doing): chīfǎ, zuòfǎ, shuōfǎ, xiǎngfǎ",
      "wǒ zài nǔlì + verb (working hard at)",
      "duì … hěn mǎnyì (satisfied with)",
    ],
    words: [
      { pinyin: "jiǎnféi", meaning: "lose weight, diet (neutral: jiǎn zhòng)", example: { pinyin: "Wǒ zài nǔlì jiǎnféi.", english: "I am working hard to lose weight." } },
    ],
  },
  {
    date: "2026-11-05",
    count: 26,
    summary: "Talking about a deep chat with dad, then built 'Jīntiān wǎnshang wǒ (gēn) wǒ mā liáo de hěn jiǔ', 'Wǒ gēn wǒ péngyou liáo de hěn kāixīn' and 'Wǒ zài nǔlì jiǎnféi, suǒyǐ wǒ bù chī mǐfàn'.",
    grammar: [
      "verb + de + hěn + adjective (how it was done): liáo de hěn shēn, liáo de hěn jiǔ",
      "gēn [person] + verb (with someone); hé is the more formal alternative",
      "méi (didn't / haven't yet) vs bù (habit, choice, future)",
    ],
    words: [
      { pinyin: "jīntiān wǎnshang", meaning: "tonight (today evening)", example: { pinyin: "Jīntiān wǎnshang wǒ gēn māma liáo le hěn jiǔ.", english: "I talked with Mum for a long time tonight." } },
      { pinyin: "liáo", meaning: "chat, talk (full form: liáotiān)", example: { pinyin: "Wǒmen liáo le yí ge xiǎoshí.", english: "We chatted for an hour." } },
      { pinyin: "hěn jiǔ", meaning: "a long time", example: { pinyin: "Wǒ děng le hěn jiǔ.", english: "I waited a long time." } },
      { pinyin: "gēn", meaning: "with (gēn [person] + verb; formal: hé)", example: { pinyin: "Wǒ gēn kāifā rényuán yǒu tóngyàng de wèntí.", english: "I have the same problem as the developers." } },
      { pinyin: "péngyou", meaning: "friend", example: { pinyin: "Wǒ gēn péngyou yìqǐ chī fàn.", english: "I eat with a friend." } },
      { pinyin: "kāixīn", meaning: "happy", example: { pinyin: "Tīngdào zhège xiāoxi wǒ hěn kāixīn.", english: "I am happy to hear this news." } },
      { pinyin: "nǔlì", meaning: "try hard (wǒ zài nǔlì + verb; quick try: shìshi)", example: { pinyin: "Wǒ zài nǔlì xué Zhōngwén.", english: "I am working hard at Chinese." } },
      { pinyin: "suǒyǐ", meaning: "so, therefore", example: { pinyin: "Wǒ hěn lèi, suǒyǐ xiān zǒu le.", english: "I am tired, so I am heading out." } },
      { pinyin: "mǐfàn", meaning: "rice (as a meal)", example: { pinyin: "Wǒ jīntiān bù chī mǐfàn.", english: "I am not eating rice today." } },
      { pinyin: "hái méi", meaning: "haven't yet (méi = didn't; bù = don't/won't by choice)", example: { pinyin: "Wǒ hái méi zuò wán.", english: "I haven't finished yet." } },
      { pinyin: "zuò wán", meaning: "finish doing (verb + wán)", example: { pinyin: "Wǒ bǎ bào gào zuò wán le.", english: "I finished the report." } },
      { pinyin: "míngtiān", meaning: "tomorrow", example: { pinyin: "Míngtiān wǒmen kāi huì.", english: "We have a meeting tomorrow." } },
      { pinyin: "tīngdǒng", meaning: "understand by listening, catch (wǒ méi tīngdǒng = I didn't catch that)", example: { pinyin: "Duìbuqǐ, wǒ méi tīngdǒng.", english: "Sorry, I didn't catch that." } },
      { pinyin: "bǎo", meaning: "full (wǒ bǎo le = I'm full; can't eat more: chī bú xià)", example: { pinyin: "Wǒ bǎo le, chī bú xià le.", english: "I am full, I can't eat more." } },
      { pinyin: "zài", meaning: "again, more (before the verb: zài chī, zài shuō)", example: { pinyin: "Nǐ zài shuō yí cì.", english: "Say it once more." } },
      { pinyin: "xiǎng xiang", meaning: "think it over (wǒ zài xiǎng xiang = let me think more)", example: { pinyin: "Wǒ zài xiǎng xiang, nǐ děng yíxià.", english: "Let me think it over, wait a second." } },
      { pinyin: "gàosu", meaning: "tell", example: { pinyin: "Nǐ gàosu wǒ zhēnxiàng ba.", english: "Tell me what really happened." } },
      { pinyin: "bà", meaning: "dad (softer: bàba)", example: { pinyin: "Wǒ bà jīntiān hěn lèi.", english: "My dad is tired today." } },
      { pinyin: "māma", meaning: "mum (short: mā)", example: { pinyin: "Wǒ māma zuò de cài hěn hǎo.", english: "The food my mum cooks is good." } },
      { pinyin: "yīnwèi", meaning: "because", example: { pinyin: "Wǒ méi qù, yīnwèi wǒ bìng le.", english: "I didn't go, because I was sick." } },
      { pinyin: "xíguàn", meaning: "habit (noun) / be used to (verb); adapting: shìyìng", example: { pinyin: "Zǎo qǐ shì yí ge hǎo xíguàn.", english: "Getting up early is a good habit." } },
      { pinyin: "dànshì", meaning: "but", example: { pinyin: "Wǒ xiǎng qù, dànshì jīntiān tài máng.", english: "I want to go, but I am too busy today." } },
      { pinyin: "zǎo qǐ", meaning: "get up early (yí ge hǎo xíguàn = a good habit)", example: { pinyin: "Wǒ měi tiān zǎo qǐ.", english: "I get up early every day." } },
      { pinyin: "jiānchí", meaning: "keep at it, persist (jiān = firm + chí = hold)", example: { pinyin: "Nǐ yào jiānchí, bié fàngqì.", english: "Keep at it, don't quit." } },
      { pinyin: "zhōngyú", meaning: "finally, at last", example: { pinyin: "Wǒmen zhōngyú zuò wán le.", english: "We finally finished." } },
      { pinyin: "chénggōng", meaning: "succeed (casual: zuò dào le = I did it)", example: { pinyin: "Wǒmen zhōngyú chénggōng le.", english: "We finally succeeded." } },
    ],
  },
  {
    date: "2026-11-07",
    count: 2,
    summary: "Built 'Wǒ yǒu zúgòu de shíjiān fùxí' (I have enough time to review).",
    grammar: [
      "yǒu + zúgòu de + noun",
      "time + verb, no separate to",
    ],
    words: [
      { pinyin: "zúgòu", meaning: "enough, sufficient (casual: gòu)", example: { pinyin: "Wǒ yǒu zúgòu de shíjiān.", english: "I have enough time." } },
      { pinyin: "fùxí", meaning: "review", example: { pinyin: "Wǒ yǒu zúgòu de shíjiān fùxí.", english: "I have enough time to review." } },
    ],
  },
  {
    date: "2026-11-11",
    count: 5,
    summary: "Used gěi in 'Wǒ gěi wǒ lǎobǎn zuò yíngxiāo' and guǎnggào in 'Míngtiān wǒ gěi lǎobǎn kàn kan xīn guǎnggào'. Used zǒngshì in 'Wǒ zǒngshì xiǎng ràng devs nǔlì gōngzuò', háishi in 'Messi zǒngshì chénggōng dànshì jīntiān wǎnshang tā háishi hěn lèi', and lǎobǎn in 'Wǒ bù xǐhuan yǒu (yí ge) lǎobǎn'. Note: zǒngshì often sounds like a complaint; use yìzhí for positive 'always'.",
    grammar: [
      "xiǎng ràng + person + verb = want someone to do",
      "háishi hěn + adjective = still (feeling), not hái hěn",
      "hé joins nouns only, not clauses; link sentences with a comma or ránhòu",
    ],
    words: [
      { pinyin: "zǒngshì", meaning: "always (casual alt: lǎoshì, often complaining)", example: { pinyin: "Wǒ zǒngshì zǎo qǐ.", english: "I always get up early." } },
      { pinyin: "háishi", meaning: "still (wǒ háishi hěn lèi = I'm still tired)", example: { pinyin: "Tā háishi hěn lèi.", english: "He is still tired." } },
      { pinyin: "lǎobǎn", meaning: "boss (dāng lǎobǎn = be the boss; dǎgōng = work for someone)", example: { pinyin: "Wǒ bù xǐhuan yǒu yí ge lǎobǎn.", english: "I don't like having a boss." } },
      { pinyin: "gěi", meaning: "give / for someone (gěi + person + verb), to (gěi nǐ dǎ diànhuà), show (gěi wǒ kàn kan)", example: { pinyin: "Wǒ gěi wǒ lǎobǎn zuò yíngxiāo.", english: "I do marketing for my boss." } },
      { pinyin: "guǎnggào", meaning: "ad, advertisement (xīn guǎnggào = new ad)", example: { pinyin: "Míngtiān wǒ gěi lǎobǎn kàn kan xīn guǎnggào.", english: "Tomorrow I'll show the boss the new ad." } },
    ],
  },
  {
    date: "2026-11-12",
    count: 2,
    summary: "Used yòu in 'Messi yòu jìn qiú le!' (Messi scored again). Used cái in 'Jīntiān lǎobǎn cái kàn (xīn) guǎnggào' (the boss only saw the new ad today). Also covered zhōngyú, yòu vs zài, and time-word order.",
    grammar: [
      "cái goes right before the verb, no le at the end: Tā shí diǎn cái lái",
      "Point in time or place goes before the verb; duration goes after: Wǒ jīntiān zài gōngsī gōngzuò le sān ge xiǎoshí",
      "yòu = again (already happened, often + le, can sound annoyed) vs zài = again (future)",
    ],
    words: [
      { pinyin: "cái", meaning: "only then, not until (opposite: jiù)", example: { pinyin: "Jīntiān lǎobǎn cái kàn guǎnggào.", english: "The boss only saw the ad today." } },
      { pinyin: "yòu", meaning: "again (already happened, + le; future again: zài)", example: { pinyin: "Messi yòu jìn qiú le!", english: "Messi scored again!" } },
    ],
  },
  {
    date: "2026-11-13",
    count: 41,
    summary: "Business practice: 'Rúguǒ lǎobǎn bù mǎnyì de huà, wǒ jiù zài zuò yí cì', 'Duì wǒ lái shuō, gěi kèhù zuò guǎnggào zuì zhòngyào', 'Wǒ yìzhí hěn zàihu zhège kèhù', 'Zhège jìhuà hěn hǎo, érqiě kèhù yě hěn xǐhuan', 'Wǒ zài zhǔnbèi jìhuà, érqiě lǎobǎn yě hěn mǎnyì', 'Duì wǒmen gōngsī lái shuō, xiànzài de píngjǐng shì wǒmen de kāifā sùdù'. Later: 'Yǐqián wǒ juéde sùdù zuì zhòngyào, dànshì xiànzài wǒ juéde zhànlüè gèng zhòngyào', 'Kāi huì yǐhòu, wǒ xiǎng tǎolùn kèhù de yāoqiú', 'Gōngkāi chūguǐ tài shǎ le', 'Wǒ juéde wǒmen yīnggāi měi ge xīngqī kāi huì'. Then: 'Shàng cì lǎobǎn bù xǐhuan wǒ zhǔnbèi de guǎnggào', 'Wǒ bǎ zhànlüè zhǔnbèi wán le', 'Shì bu shì wǒmen de guǎnggào gēn tāmen de chàbuduō', 'Gēnjù shàng ge yuè de shùjù, wǒmen de kèhù gèng zàihu sùdù', 'Gēn wǒmen de duìshǒu bǐ qǐlái, wǒmen de kèhù gèng zàihu jiéguǒ'. Also 'Wǒmen gōngsī de píngjǐng shì kāifā sùdù, suǒyǐ wǒmen xūyào tígāo sùdù'. Later: 'Qián CFO yǒu hěn duō rénmài', 'Jensen líkāi Nvidia yǐhòu tā hái yǒu hěn duō rénmài'. 41 words, about four times the daily goal. Also covered duì vs direct verbs, duì… lái shuō vs gěi, jìhuà vs zhànlüè, zhǔnbèi, píngjǐng, guānjiàn.",
    grammar: [
      "Rúguǒ … de huà, (nà) … jiù …: if … then …",
      "duì X lái shuō opens a sentence for a viewpoint; gěi X before the verb when X receives something",
      "Action/feeling verbs (zàihu, xǐhuan, fùzé) take the object directly; adjectives (mǎnyì, zhòngyào) need duì",
      "hé joins nouns only; érqiě / yě join clauses (yě goes before the verb)",
    ],
    words: [
      { pinyin: "zàihu", meaning: "care about (zài = at, hu = particle)", example: { pinyin: "Wǒ yìzhí hěn zàihu zhège kèhù.", english: "I have always cared about this client." } },
      { pinyin: "yìzhí", meaning: "always, all along (positive)", example: { pinyin: "Tā yìzhí hěn nǔlì.", english: "He has always worked hard." } },
      { pinyin: "kèhù", meaning: "client", example: { pinyin: "Kèhù juéde wǒmen de jiàocái hěn guì.", english: "The client thinks our materials are expensive." } },
      { pinyin: "érqiě", meaning: "and also (joins clauses)", example: { pinyin: "Jìhuà hěn hǎo, érqiě kèhù yě hěn xǐhuan.", english: "The plan is good, and the client likes it too." } },
      { pinyin: "jiù", meaning: "then, just (nà … jiù …)", example: { pinyin: "Rúguǒ lǎobǎn bù mǎnyì de huà, wǒ jiù zài zuò yí cì.", english: "If the boss is not satisfied, I'll just do it again." } },
      { pinyin: "de huà", meaning: "if (rúguǒ … de huà)", example: { pinyin: "Rúguǒ xià yǔ de huà, wǒmen jiù zài jiā kāi huì.", english: "If it rains, we'll meet at home." } },
      { pinyin: "zhǔnbèi", meaning: "prepare (zhǔn = ready, bèi = equip)", example: { pinyin: "Wǒ zài zhǔnbèi míngtiān de huì.", english: "I am getting ready for tomorrow's meeting." } },
      { pinyin: "píngjǐng", meaning: "bottleneck (píng = bottle, jǐng = neck)", example: { pinyin: "Wǒmen de píngjǐng shì kāifā sùdù.", english: "Our bottleneck is development speed." } },
      { pinyin: "kāifā", meaning: "develop, development", example: { pinyin: "Kāifā sùdù tài màn le.", english: "Development is too slow." } },
      { pinyin: "sùdù", meaning: "speed", example: { pinyin: "Kèhù gèng zàihu sùdù.", english: "The client cares more about speed." } },
      { pinyin: "kāi huì", meaning: "have a meeting", example: { pinyin: "Wǒmen měi ge xīngqī kāi huì.", english: "We have a meeting every week." } },
      { pinyin: "měi ge xīngqī", meaning: "every week", example: { pinyin: "Wǒ měi ge xīngqī gēn lǎobǎn liáo yí cì.", english: "I talk with the boss once a week." } },
      { pinyin: "zhànlüè", meaning: "strategy (zhàn = battle, lüè = plan)", example: { pinyin: "Xiànzài wǒ juéde zhànlüè gèng zhòngyào.", english: "Now I think strategy matters more." } },
      { pinyin: "yāoqiú", meaning: "requirement, to require", example: { pinyin: "Wǒmen yào tǎolùn kèhù de yāoqiú.", english: "We need to discuss the client's requirements." } },
      { pinyin: "tǎolùn", meaning: "discuss (takes topic directly)", example: { pinyin: "Kāi huì yǐhòu wǒmen tǎolùn yíxià.", english: "After the meeting we'll discuss it." } },
      { pinyin: "yǐhòu", meaning: "after; in the future (X yǐhòu = after X)", example: { pinyin: "Kāi huì yǐhòu wǒ gěi nǐ dǎ diànhuà.", english: "I'll call you after the meeting." } },
      { pinyin: "gèng", meaning: "even more (before adjective)", example: { pinyin: "Zhè ge fāng'àn gèng hǎo.", english: "This plan is even better." } },
      { pinyin: "gōngkāi", meaning: "publicly, openly", example: { pinyin: "Bié gōngkāi shuō zhège.", english: "Don't say this in public." } },
      { pinyin: "chūguǐ", meaning: "cheat on a partner (negative)", example: { pinyin: "Gōngkāi chūguǐ tài shǎ le.", english: "Cheating in public is a dumb move." } },
      { pinyin: "shǎ", meaning: "dumb, silly (casual)", example: { pinyin: "Zhège zhǔyi tài shǎ le.", english: "This idea is silly." } },
      { pinyin: "jiéguǒ", meaning: "result, outcome", example: { pinyin: "Kèhù gèng zàihu jiéguǒ.", english: "The client cares more about the result." } },
      { pinyin: "xià cì", meaning: "next time", example: { pinyin: "Xià cì wǒmen zǎo yìdiǎn kāi huì.", english: "Next time we'll meet a bit earlier." } },
      { pinyin: "shàng cì", meaning: "last time", example: { pinyin: "Shàng cì de guǎnggào lǎobǎn bù xǐhuan.", english: "The boss didn't like last time's ad." } },
      { pinyin: "shàng ge xīngqī", meaning: "last week", example: { pinyin: "Shàng ge xīngqī wǒ chūchāi le.", english: "I was on a business trip last week." } },
      { pinyin: "shàng ge yuè", meaning: "last month", example: { pinyin: "Shàng ge yuè de shùjù hěn hǎo.", english: "Last month's numbers were good." } },
      { pinyin: "bǎ", meaning: "takes a specific object before the verb + result, bǎ X zuò wán", example: { pinyin: "Wǒ bǎ zhànlüè zhǔnbèi wán le.", english: "I finished preparing the strategy." } },
      { pinyin: "(rúguǒ…) huì zěnmeyàng", meaning: "what would happen if…", example: { pinyin: "Rúguǒ wǒmen tíqián fā bù, huì zěnmeyàng?", english: "If we ship early, what would happen?" } },
      { pinyin: "shì bu shì", meaning: "is it the case that…? no ma", example: { pinyin: "Shì bu shì wǒmen de guǎnggào gēn tāmen de chàbuduō?", english: "Is our ad about the same as theirs?" } },
      { pinyin: "chàbuduō", meaning: "about the same", example: { pinyin: "Liǎng ge fāng'àn chàbuduō.", english: "The two plans are about the same." } },
      { pinyin: "xiān tíng xià", meaning: "pause first, stop for now", example: { pinyin: "Wǒmen xiān tíng xià, míngtiān zài shuō.", english: "Let's pause, and talk tomorrow." } },
      { pinyin: "huì bu huì", meaning: "will it / would it…?", example: { pinyin: "Kèhù huì bu huì juéde tài guì?", english: "Will the client think it is too expensive?" } },
      { pinyin: "xīwàng", meaning: "to hope", example: { pinyin: "Wǒ xīwàng xià cì néng zuò de gèng hǎo.", english: "I hope we can do better next time." } },
      { pinyin: "gēnjù", meaning: "according to, based on", example: { pinyin: "Gēnjù shàng ge yuè de shùjù, sùdù shì wèntí.", english: "Based on last month's data, speed is the problem." } },
      { pinyin: "shùjù", meaning: "data", example: { pinyin: "Zhèxiē shùjù hái bù gòu.", english: "This data is still not enough." } },
      { pinyin: "gēn … bǐ qǐlái", meaning: "compared with …", example: { pinyin: "Gēn qùnián bǐ qǐlái, wǒmen kuài duō le.", english: "Compared with last year, we are much faster." } },
      { pinyin: "duìshǒu", meaning: "competitor, rival", example: { pinyin: "Wǒmen de duìshǒu yě zài zuò guǎnggào.", english: "Our competitor is advertising too." } },
      { pinyin: "zhāo", meaning: "to recruit, to hire", example: { pinyin: "Wǒmen xiǎng zhāo liǎng ge kāifā.", english: "We want to hire two developers." } },
      { pinyin: "tígāo", meaning: "to raise, to improve; tí = lift, gāo = high", example: { pinyin: "Wǒmen xūyào tígāo sùdù.", english: "We need to raise the speed." } },
      { pinyin: "qián", meaning: "former (qián CFO; vs shàng ge for sequences)", example: { pinyin: "Qián CFO yǒu hěn duō rénmài.", english: "The former CFO has a big network." } },
      { pinyin: "rénmài", meaning: "network, connections (rén = people, mài = vein)", example: { pinyin: "Tā líkāi yǐhòu hái yǒu hěn duō rénmài.", english: "After he left he still had a big network." } },
      { pinyin: "líkāi", meaning: "to leave (+ place directly)", example: { pinyin: "Tā qùnián líkāi le gōngsī.", english: "He left the company last year." } },
    ],
  },
  {
    date: "2026-11-14",
    count: 3,
    summary: "Built 'Duì wǒ lái shuō, Jensen shì zuì hǎo de lǐngdǎo', 'Wǒ gēn kāifā rényuán yǒu tóngyàng de wèntí' and 'Kèhù juéde wǒmen jiàocái hěn guì'. Also covered zhī yī (one of), hái hěn nánguò (still sad), zài X fāngmiàn, A gēn B yǒu tóngyàng de X, mùbiāo, and xiān zǒu le.",
    grammar: [
      "A gēn B yǒu tóngyàng/yíyàng de X = A has the same X as B (or A de X gēn B yíyàng)",
      "zài X fāngmiàn = when it comes to X",
      "[group] zhī yī = one of [group], at the end",
      "tài … le = too …; hěn = very",
      "Wǒ xiān zǒu le = I'm heading out",
    ],
    words: [
      { pinyin: "lǐngdǎo", meaning: "leader (lǐng = lead, dǎo = guide)", example: { pinyin: "Duì wǒ lái shuō, tā shì zuì hǎo de lǐngdǎo.", english: "For me, he is the best leader." } },
      { pinyin: "kāifā rényuán", meaning: "developer (casual: kāifā)", example: { pinyin: "Wǒ gēn kāifā rényuán yǒu tóngyàng de wèntí.", english: "I have the same problem as the developers." } },
      { pinyin: "guì", meaning: "expensive (opposite: piányi)", example: { pinyin: "Kèhù juéde wǒmen de jiàocái hěn guì.", english: "The client thinks our materials are expensive." } },
    ],
  },
  {
    date: "2026-11-15",
    count: 8,
    summary: "Mined 30 words from the Oct 15 product meeting plus general verbs and nouns, learning them one by one with spaced-repetition examples. Used yuángōng in 'Yuánlái wǒmen duìshǒu de yuángōng yǒu gèng duō jīngyàn', jùjué in 'Zuìjìn lǎobǎn jùjué le wǒ de yíngxiāo jìhuà', and chūchāi plus fù qián in 'Wǒmen chūchāi de shíhou, lǎobǎn yìzhí fù qián'. Used gǎibiàn, then jiějué and bànfǎ in 'Nǐ zhǎodào jiějué zhège wèntí de bànfǎ', and tuījiàn in 'Wǒ xīwàng nǐ kěyǐ tuījiàn hěn hǎo zhuànqián de bànfǎ' and 'Gēnjù shùjù, wǒ tuījiàn wǒmen líkāi zhège shìchǎng'.",
    grammar: [
      "yuánlái = turns out (start of sentence or after subject); also 'originally'",
      "jùjué + object directly, no duì",
      "verb + object + de bànfǎ",
      "jiějué is a verb and also a noun in jiějué bànfǎ",
      "gěi + person + tuījiàn + thing",
      "le goes after the verb: tuījiàn le",
    ],
    words: [
      { pinyin: "yuángōng", meaning: "employee (yuán = member, gōng = work)", example: { pinyin: "Duìshǒu de yuángōng yǒu gèng duō jīngyàn.", english: "The competitor's employees have more experience." } },
      { pinyin: "jùjué", meaning: "reject, refuse (+ object directly)", example: { pinyin: "Lǎobǎn jùjué le wǒ de jìhuà.", english: "The boss rejected my plan." } },
      { pinyin: "chūchāi", meaning: "business trip (lǚyóu = vacation)", example: { pinyin: "Wǒmen xià ge yuè chūchāi.", english: "We have a business trip next month." } },
      { pinyin: "fù qián", meaning: "pay (mǎidān = pick up the bill)", example: { pinyin: "Chūchāi de shíhou lǎobǎn fù qián.", english: "The boss pays when we travel for work." } },
      { pinyin: "gǎibiàn", meaning: "to change (gǎi = change, biàn = change)", example: { pinyin: "Zhège jiéguǒ bù hǎo, suǒyǐ wǒmen yào gǎibiàn bànfǎ.", english: "This result is not good, so we need to change the method." } },
      { pinyin: "jiějué", meaning: "to solve (also a noun in jiějué bànfǎ)", example: { pinyin: "Nǐ zhǎodào jiějué zhège wèntí de bànfǎ.", english: "You found a way to solve this problem." } },
      { pinyin: "bànfǎ", meaning: "way, method (verb + object + de bànfǎ)", example: { pinyin: "Wǒ xīwàng nǐ kěyǐ tuījiàn hěn hǎo zhuànqián de bànfǎ.", english: "I hope you can recommend a really good way to make money." } },
      { pinyin: "tuījiàn", meaning: "to recommend (gěi + person + tuījiàn + thing)", example: { pinyin: "Gēnjù shùjù, wǒ tuījiàn wǒmen líkāi zhège shìchǎng.", english: "Based on the data, I recommend we leave this market." } },
    ],
  },
  {
    date: "2026-11-16",
    count: 1,
    summary: "Used dǎsuàn in 'Jīntiān wǎnshang wǒ dǎsuàn fùxí wǒ wàng le de cí' and 'Xià ge xīngqī wǒ dǎsuàn zài kàn yíxià shùjù'.",
    grammar: [
      "subject + dǎsuàn + verb",
      "bù dǎsuàn = don't plan to",
      "xià ge xīngqī, with ge",
      "fùxí is for study review, for data say kàn yíxià",
    ],
    words: [
      { pinyin: "dǎsuàn", meaning: "to plan to, intend to (dǎ = do, suàn = calculate)", example: { pinyin: "Jīntiān wǎnshang wǒ dǎsuàn fùxí wǒ wàng le de cí.", english: "Tonight I plan to review the words I forgot." } },
    ],
  },
  {
    date: "2026-11-17",
    count: 1,
    summary: "Used kěndìng in 'Gēnjù shùjù, xià cì jiéguǒ kěndìng huì gèng hǎo'.",
    grammar: ["kěndìng huì + adjective or verb = definitely will"],
    words: [
      { pinyin: "kěndìng", meaning: "definitely, for sure (kěn = affirm, dìng = fixed)", example: { pinyin: "Gēnjù shùjù, xià cì jiéguǒ kěndìng huì gèng hǎo.", english: "Based on the data, next time the results will definitely be better." } },
    ],
  },
  {
    date: "2026-11-19",
    count: 1,
    summary: "Used wǎnghóng in 'Xià cì wǒmen huì zhǎo yí ge wǎnghóng, dànshì jiéguǒ kěndìng yào kàn tā de yāoqiú'.",
    grammar: ["yí ge wǎnghóng = an influencer"],
    words: [
      { pinyin: "wǎnghóng", meaning: "influencer, internet celebrity (wǎng = internet, hóng = red, popular)", example: { pinyin: "Xià cì wǒmen huì zhǎo yí ge wǎnghóng, dànshì jiéguǒ kěndìng yào kàn tā de yāoqiú.", english: "Next time we'll find an influencer, but the results definitely depend on their requirements." } },
    ],
  },
  {
    date: "2026-11-23",
    count: 1,
    summary: "Used hétong in 'Wǒ míngtiān chūchāi, qù qiān hétong'.",
    grammar: ["measure word fèn", "qiān hétong = sign a contract"],
    words: [
      { pinyin: "hétong", meaning: "contract", example: { pinyin: "Wǒ míngtiān chūchāi, qù qiān hétong.", english: "I'm going on a business trip tomorrow to sign the contract." } },
    ],
  },
  {
    date: "2026-11-28",
    count: 3,
    summary: "Used méi cuò in 'Nǐ shuō de méi cuò', qíshí in 'Zhège xiàngmù qíshí bù nán', and lǐjiě in 'Wǒ lǐjiě nǐ yìsi'.",
    grammar: [],
    words: [
      { pinyin: "méi cuò", meaning: "correct, not bad", example: { pinyin: "Nǐ shuō de méi cuò.", english: "You're right." } },
      { pinyin: "qíshí", meaning: "actually, to be honest", example: { pinyin: "Zhège xiàngmù qíshí bù nán.", english: "This project actually isn't hard." } },
      { pinyin: "lǐjiě", meaning: "understand (someone's point)", example: { pinyin: "Wǒ lǐjiě nǐ yìsi.", english: "I understand what you mean." } },
    ],
  },
  {
    date: "2026-12-04",
    count: 2,
    summary: "Used dònglì in 'Wǒ juéde dònglì cóng hěn duō dìfang lái' and cóng … lái in 'Wǒmen de kèhù cóng hěn duō dìfang lái'.",
    grammar: ["cóng … lái = come from …, with the source in the middle"],
    words: [
      { pinyin: "dònglì", meaning: "motivation, drive", example: { pinyin: "Wǒ juéde dònglì cóng hěn duō dìfang lái.", english: "I feel motivation comes from lots of places." } },
      { pinyin: "cóng … lái", meaning: "come from …, with the source in the middle", example: { pinyin: "Wǒmen de kèhù cóng hěn duō dìfang lái.", english: "Our clients come from many places." } },
    ],
  },
  {
    date: "2026-12-09",
    count: 6,
    summary: "Used jiǎng in 'Mad Men shì jiǎng yíngxiāo de', bùfen in 'Wǒ zuì xǐhuan de bùfen shì tāmen jiǎng yíngxiāo de shíhou', gōutōng in 'Don Draper bú tài huì gōutōng', shēngqì in 'Xiànzài Don Draper lǎopó zài shēng tā de qì', and guānxīn plus gòu in 'Don Draper bú gòu guānxīn tā lǎopó'.",
    grammar: ["shì jiǎng … de = is about …", "shēng A de qì = be mad at A", "gòu goes before the verb or adjective"],
    words: [
      { pinyin: "jiǎng", meaning: "to be about, to talk about", example: { pinyin: "Mad Men shì jiǎng yíngxiāo de.", english: "Mad Men is about marketing." } },
      { pinyin: "bùfen", meaning: "part", example: { pinyin: "Wǒ zuì xǐhuan de bùfen shì tāmen jiǎng yíngxiāo de shíhou.", english: "My favorite part is when they talk about marketing." } },
      { pinyin: "gōutōng", meaning: "to communicate", example: { pinyin: "Don Draper bú tài huì gōutōng.", english: "Don Draper isn't very good at communicating." } },
      { pinyin: "shēngqì", meaning: "to get angry (shēng A de qì = be mad at A)", example: { pinyin: "Xiànzài Don Draper lǎopó zài shēng tā de qì.", english: "Right now Don Draper's wife is mad at him." } },
      { pinyin: "guānxīn", meaning: "to care about, pay attention to someone (emotionally)", example: { pinyin: "Don Draper bú gòu guānxīn tā lǎopó.", english: "Don Draper doesn't care enough about his wife." } },
      { pinyin: "gòu", meaning: "enough (goes before the verb or adjective)", example: { pinyin: "Don Draper bú gòu guānxīn tā lǎopó.", english: "Don Draper doesn't care enough about his wife." } },
    ],
  },
  {
    date: "2026-12-11",
    count: 1,
    summary: "Used yālì dà in 'Zuìjìn wǒ lǎobǎn yālì hěn dà, suǒyǐ tā yìzhí hěn shēngqì'.",
    grammar: ["yālì dà = stressed (literally pressure big)", "slang: yālì shān dà"],
    words: [
      { pinyin: "yālì dà", meaning: "stressed (lit. pressure big); slang: yālì shān dà", example: { pinyin: "Zuìjìn wǒ lǎobǎn yālì hěn dà, suǒyǐ tā yìzhí hěn shēngqì.", english: "My boss has been really stressed lately, so he's always angry." } },
    ],
  },
  {
    date: "2026-12-12",
    count: 2,
    totalSentences: 4,
    summary: "Used piàn in 'Don Draper lǎopó fāxiàn tā piàn le tā' and jiēshòu in 'Wǒ jiēshòu bù liǎo tā chūguǐ'.",
    grammar: ["piàn + person = lie to someone", "jiēshòu bù liǎo = can't accept, can't get past"],
    words: [
      { pinyin: "piàn", meaning: "to lie to, deceive (piàn + person)", example: { pinyin: "Don Draper lǎopó fāxiàn tā piàn le tā.", english: "Don Draper's wife found out he lied to her." } },
      { pinyin: "jiēshòu", meaning: "to accept, get past (jiēshòu bù liǎo = can't accept / can't get past)", example: { pinyin: "Wǒ jiēshòu bù liǎo tā chūguǐ.", english: "I can't accept that he cheated." } },
    ],
  },
  {
    date: "2026-12-13",
    count: 3,
    totalSentences: 3,
    summary: "Used dāngchū in 'Wǒ dāngchū xiǎng zuò guǎnggào, yīnwèi zhè ge jìnéng hěn zhíqián', zhíqián in 'Huì shuō Zhōngwén hěn zhíqián', and bǐ in 'Huì shuō Zhōngwén bǐ huì shuō Fǎyǔ gèng zhíqián'.",
    grammar: ["dāngchū = back then, at the start, originally", "zhí + qián = worth money", "A bǐ B + adjective"],
    words: [
      { pinyin: "dāngchū", meaning: "back then, at the start (originally)", example: { pinyin: "Wǒ dāngchū xiǎng zuò guǎnggào, yīnwèi zhè ge jìnéng hěn zhíqián.", english: "Back then I wanted to do advertising, because this skill is worth a lot of money." } },
      { pinyin: "zhíqián", meaning: "valuable, worth money (zhí + qián)", example: { pinyin: "Huì shuō Zhōngwén hěn zhíqián.", english: "Being able to speak Chinese is worth a lot of money." } },
      { pinyin: "bǐ", meaning: "compared to, than (A bǐ B + adj)", example: { pinyin: "Huì shuō Zhōngwén bǐ huì shuō Fǎyǔ gèng zhíqián.", english: "Being able to speak Chinese is worth more than being able to speak French." } },
    ],
  },
  {
    date: "2026-12-14",
    count: 15,
    totalSentences: 20,
    summary: "Used bǐjiào in 'Gōngzuò de huà, huì shuō Zhōngwén bǐjiào hǎo', tǐng hǎo de in 'Nǐ tǐng hǎo de', nà jiù hǎo, bāng máng, and rènshi in 'Nà jiù hǎo. Nǐ yào wǒ bāng máng ma? Wǒ rènshi hěn duō Měiguó gōngsī', guo in 'Wǒ zhǎo guo Měiguó kèhù', yìbān in 'Wǒ yìbān zài LinkedIn shàng gěi tāmen fā xiāoxi', shuǐguǒ in 'Wǒ yě yào mǎi shuǐguǒ. Wǒ yào mǎi xiāngjiāo, cǎoméi hé lánméi', lánméi, měi cì, and yìdiǎn in 'Měi cì chī lánméi, wǒ dōu gěi wǒ lǎopó yìdiǎn', zuò fàn, bǐrú, and cài in 'Bù, wǒ lǎopó bú huì zuò Yìndù cài. Tā huì zuò yìdiǎn Zhōngguó cài, bǐrú jiǎozi', and bú pèi in 'Wǒ lǎopó gěi wǒ zuò le jiǎozi, wǒ bú pèi'.",
    grammar: ["bǐjiào hǎo = casual it's better", "tǐng hǎo de = pretty good", "nà jiù hǎo = glad to hear it, then that's good", "rènshi = know a person or company personally", "verb + guo = have done before", "méi + verb + guo = never done", "yìbān = usually, normally; alone = so-so", "měi cì … dōu + verb = every time", "zuò fàn = to cook; zuò + dish names one", "country + cài = that cuisine", "pèi = deserve, be worthy of, match"],
    words: [
      { pinyin: "bǐjiào", meaning: "comparatively, rather (casual it's better in bǐjiào hǎo)", example: { pinyin: "Gōngzuò de huà, huì shuō Zhōngwén bǐjiào hǎo.", english: "When it comes to work, it's better to speak Chinese." } },
      { pinyin: "tǐng hǎo de", meaning: "pretty good", example: { pinyin: "Nǐ tǐng hǎo de.", english: "You're doing pretty good." } },
      { pinyin: "nà jiù hǎo", meaning: "glad to hear it, then that's good", example: { pinyin: "Nà jiù hǎo. Nǐ yào wǒ bāng máng ma? Wǒ rènshi hěn duō Měiguó gōngsī.", english: "Glad to hear it. Want me to help? I know a lot of American companies." } },
      { pinyin: "bāng máng", meaning: "to help out", example: { pinyin: "Nà jiù hǎo. Nǐ yào wǒ bāng máng ma? Wǒ rènshi hěn duō Měiguó gōngsī.", english: "Glad to hear it. Want me to help? I know a lot of American companies." } },
      { pinyin: "rènshi", meaning: "to know a person or company personally", example: { pinyin: "Nà jiù hǎo. Nǐ yào wǒ bāng máng ma? Wǒ rènshi hěn duō Měiguó gōngsī.", english: "Glad to hear it. Want me to help? I know a lot of American companies." } },
      { pinyin: "guo", meaning: "have done before (verb + guo; méi + verb + guo = never done)", example: { pinyin: "Wǒ zhǎo guo Měiguó kèhù.", english: "I've looked for American clients before." } },
      { pinyin: "yìbān", meaning: "usually, normally (alone = so-so)", example: { pinyin: "Wǒ yìbān zài LinkedIn shàng gěi tāmen fā xiāoxi.", english: "I usually message them on LinkedIn." } },
      { pinyin: "shuǐguǒ", meaning: "fruit", example: { pinyin: "Wǒ yě yào mǎi shuǐguǒ. Wǒ yào mǎi xiāngjiāo, cǎoméi hé lánméi.", english: "I also want to buy fruit. I want to buy bananas, strawberries, and blueberries." } },
      { pinyin: "lánméi", meaning: "blueberry", example: { pinyin: "Měi cì chī lánméi, wǒ dōu gěi wǒ lǎopó yìdiǎn.", english: "Every time I eat blueberries, I give my wife some." } },
      { pinyin: "měi cì", meaning: "every time (měi cì … dōu + verb)", example: { pinyin: "Měi cì chī lánméi, wǒ dōu gěi wǒ lǎopó yìdiǎn.", english: "Every time I eat blueberries, I give my wife some." } },
      { pinyin: "yìdiǎn", meaning: "some, a little", example: { pinyin: "Měi cì chī lánméi, wǒ dōu gěi wǒ lǎopó yìdiǎn.", english: "Every time I eat blueberries, I give my wife some." } },
      { pinyin: "zuò fàn", meaning: "to cook in general (zuò + dish to name one)", example: { pinyin: "Bù, wǒ lǎopó bú huì zuò Yìndù cài. Tā huì zuò yìdiǎn Zhōngguó cài, bǐrú jiǎozi.", english: "No, my wife can't cook Indian food. She can make some Chinese food, like dumplings." } },
      { pinyin: "bǐrú", meaning: "for example, like", example: { pinyin: "Bù, wǒ lǎopó bú huì zuò Yìndù cài. Tā huì zuò yìdiǎn Zhōngguó cài, bǐrú jiǎozi.", english: "No, my wife can't cook Indian food. She can make some Chinese food, like dumplings." } },
      { pinyin: "cài", meaning: "food or dishes (country + cài = cuisine)", example: { pinyin: "Bù, wǒ lǎopó bú huì zuò Yìndù cài. Tā huì zuò yìdiǎn Zhōngguó cài, bǐrú jiǎozi.", english: "No, my wife can't cook Indian food. She can make some Chinese food, like dumplings." } },
      { pinyin: "bú pèi", meaning: "don't deserve it (pèi = deserve, be worthy of, match)", example: { pinyin: "Wǒ lǎopó gěi wǒ zuò le jiǎozi, wǒ bú pèi.", english: "My wife made me dumplings, I don't deserve it." } },
    ],
  },
];
