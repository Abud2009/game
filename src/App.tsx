import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Apple, BookOpen, Check, ChevronLeft, Clock3, Eye, EyeOff, Hammer, Home, Languages, Paintbrush, PartyPopper, Play, RotateCcw, Settings2, Shirt, Sparkles, Theater, Trophy, Users, Volume2, VolumeX, X, ChefHat } from "lucide-react";
import { categories, wordsForDifficulty, type Category, type Difficulty, type LangMode, type Method, type WordItem } from "./game/content";
import "./App.css";

type Stage = "ready" | "secret" | "active" | "result";
type Screen = "setup" | "game" | "winner";
const stopAudioUrl = "https://files.catbox.moe/q4h954.mp3";
const difficultyLevels: Difficulty[] = ["easy", "medium", "hard", "insane"];
type Decks = Record<Difficulty, WordItem[]>;
const emptyDecks = (): Decks => ({ easy: [], medium: [], hard: [], insane: [] });

const copy = {
  tagline: ["لعبة وصف الكلمات لفرقين", "Hra popisování slov pro dva týmy"], rulesBtn: ["طريقة اللعب", "Jak hrát"],
  teamsTitle: ["الفريقان", "Týmy"], teamA: ["اسم الفريق الأول", "Název týmu 1"], teamB: ["اسم الفريق الثاني", "Název týmu 2"],
  categoriesTitle: ["اختر الفئات", "Vyber kategorie"], categoriesSub: ["كلمات ملموسة للتمثيل أو الرسم — دون الحاجة إلى معلومات عامة.", "Konkrétní slova pro pantomimu nebo kreslení — bez všeobecných znalostí."],
  difficultyTitle: ["اختر مستوى الصعوبة", "Vyber obtížnost"], difficultySub: ["اختر المستوى الافتراضي، ويمكنك تغييره قبل كل كلمة.", "Vyber výchozí úroveň; před každým slovem ji můžeš změnit."],
  wordDifficulty: ["صعوبة هذه الكلمة", "Obtížnost tohoto slova"],
  easy: ["سهل", "Lehká"], medium: ["متوسط", "Střední"], hard: ["صعب", "Těžká"], insane: ["جنوني", "Šílená"],
  wordsRemaining: ["كلمة متبقية", "slov zbývá"], endless: ["جولات بلا نهاية", "Nekonečná kola"], endGame: ["إنهاء اللعبة", "Ukončit hru"],
  selectAll: ["تحديد الكل", "Vybrat vše"], clearAll: ["إلغاء الكل", "Zrušit výběr"], selected: ["فئات مختارة", "vybrané kategorie"],
  roundLength: ["مدة الجولة", "Délka kola"], methodPref: ["طريقة الوصف الافتراضية", "Výchozí způsob popisu"],
  random: ["عشوائي", "Náhodně"], pantomime: ["تمثيل", "Pantomima"], drawing: ["رسم", "Kreslení"],
  start: ["ابدؤوا اللعب — جولات بلا نهاية", "Spustit hru — nekonečná kola"], needCategory: ["اختر فئة واحدة على الأقل للبدء.", "Vyber alespoň jednu kategorii."],
  scoreRule: ["الإجابة الصحيحة = نقطة واحدة فقط. لا توجد نقاط سالبة.", "Správná odpověď = 1 bod. Žádné body se neodečítají."],
  sameWord: ["نفس الكلمة للفريقين", "Stejné slovo pro oba týmy"], representative: ["يمثّل فريقه الآن", "Hraje za svůj tým"],
  privateInstruction: ["ليقترب ممثلا الفريقين ويشاهدا الكلمة سراً. على بقية اللاعبين ألا ينظروا!", "Mějte se podívat jen dva hráči — jeden z každého týmu. Ostatní se nedívejte!"],
  reveal: ["أنا الممثلان — أظهر الكلمة", "Ukázat slovo oběma hráčům"], hideStart: ["حسناً، أخفِ الكلمة وابدؤا!", "Skrýt slovo a začít!"],
  lookAway: ["احفظا الكلمة الآن ثم اضغطا الزر", "Zapamatujte si ji a stiskněte tlačítko"], startDescribing: ["الوصف يبدأ الآن!", "Teď popisujte!"],
  activeHint: ["الممثلان يصفان الكلمة نفسها في الوقت نفسه لفرقهما.", "Oba hráči současně popisují svým týmům stejné slovo."],
  guessedFirst: ["أول من يخمّن بشكل صحيح يأخذ نقطة", "Tým, který uhodne dřív, získá 1 bod"], noPoint: ["لا نقاط — الجولة التالية", "Bez bodu — další kolo"],
  changeWord: ["كلمة أخرى", "Jiné slovo"], showWord: ["إظهار الكلمة", "Zobrazit slovo"], hideWord: ["إخفاء الكلمة", "Skrýt slovo"],
  gotPoint: ["حصل على النقطة!", "získává bod!"], nobodyPoint: ["انتهت الجولة بدون نقاط", "Kolo končí bez bodu"],
  nextRound: ["الجولة التالية", "Další kolo"], seeWinner: ["إعلان الفائز", "Vyhlásit vítěze"], finalWinner: ["الفائز!", "Vítěz!"],
  tie: ["تعادل رائع!", "Skvělá remíza!"], finalScore: ["النتيجة النهائية", "Konečné skóre"], playAgain: ["العب مرّة أخرى", "Hrát znovu"],
  newSetup: ["فئات وأسماء جديدة", "Nové nastavení"], backSetup: ["تغيير الإعدادات", "Změnit nastavení"], sound: ["الصوت", "Zvuk"], close: ["إغلاق", "Zavřít"],
  rulesTitle: ["كيف تُلعب «كلمة واحدة»؟", "Jak hrát Jedno slovo?"],
  step1: ["في كل جولة يختار الفريقان ممثلاً واحداً لكل فريق.", "V každém kole si každý tým vybere jednoho hráče."],
  step2: ["يرى الممثلان نفس الكلمة السرية على الشاشة.", "Oba hráči společně uvidí stejné tajné slovo."],
  step3: ["يصفانها في الوقت نفسه لفرقهما بالتمثيل أو بالرسم — دون قول الكلمة نفسها.", "Současně ji popisují svým týmům pantomimou nebo kresbou — bez říkání samotného slova."],
  step4: ["الفريق الذي يخمّنها أولاً يحصل على نقطة. العبوا بلا نهاية وأنهوا اللعبة عندما تريدون.", "Tým, který ji uhodne jako první, získá bod. Hrajte bez omezení a hru ukončete, kdykoli budete chtít."],
  drawingNote: ["للرسم: حضّر ورقة وقلماً لكل فريق. لا يُسمح برسم حروف أو كتابة الكلمة.", "Pro kreslení: připravte oběma týmům papír a tužku. Není dovoleno psát písmena."],
  categoryCount: ["كلمة في الفئات المختارة", "slov ve vybraných kategoriích"],
};
function shuffle<T>(items: T[]): T[] { const out = [...items]; for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }
function buildDeck(selected: string[], difficulty: Difficulty): WordItem[] { return shuffle(categories.filter((c) => selected.includes(c.id)).flatMap((c) => wordsForDifficulty(c, difficulty))); }
function sameWord(a: WordItem, b: WordItem) { return a.ar === b.ar && a.cs === b.cs; }
function CategoryIcon({ category, size = 22 }: { category: Category; size?: number }) {
  const props = { size, strokeWidth: 2.2 };
  switch (category.icon) { case "chef": return <ChefHat {...props} />; case "home": return <Home {...props} />; case "shirt": return <Shirt {...props} />; case "sparkles": return <Sparkles {...props} />; case "hammer": return <Hammer {...props} />; case "apple": return <Apple {...props} />; case "ball": return <PartyPopper {...props} />; default: return <BookOpen {...props} />; }
}

export function App() {
  const [screen, setScreen] = useState<Screen>("setup"), [langMode, setLangMode] = useState<LangMode>("both"), [soundOn, setSoundOn] = useState(true), [rulesOpen, setRulesOpen] = useState(false);
  const [teamNames, setTeamNames] = useState(["الفريق الأزرق", "الفريق البرتقالي"]), [selectedCats, setSelectedCats] = useState<string[]>(categories.map((c) => c.id));
  const [secondsSetting, setSecondsSetting] = useState(60), [methodPref, setMethodPref] = useState<"random" | Method>("random"), [decks, setDecks] = useState<Decks>(emptyDecks);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [roundIndex, setRoundIndex] = useState(0), [word, setWord] = useState<WordItem>(categories[0].words[0]), [method, setMethod] = useState<Method>("pantomime"), [stage, setStage] = useState<Stage>("ready");
  const [scores, setScores] = useState([0, 0]), [secondsLeft, setSecondsLeft] = useState(60), [timerPaused, setTimerPaused] = useState(false), [timeUpSoundPlaying, setTimeUpSoundPlaying] = useState(false);
  const timeUpFiredRef = useRef(false), stopAudioRef = useRef<HTMLAudioElement | null>(null);
  const [customSeconds, setCustomSeconds] = useState("60"), [showActiveWord, setShowActiveWord] = useState(false), [roundWinner, setRoundWinner] = useState<0 | 1 | null>(null);
  const safeTeamNames = [teamNames[0].trim() || "الفريق الأزرق", teamNames[1].trim() || "الفريق البرتقالي"];
  const poolCount = useMemo(() => categories.filter((c) => selectedCats.includes(c.id)).reduce((s, c) => s + wordsForDifficulty(c, difficulty).length, 0), [selectedCats, difficulty]);
  const beep = useCallback((win = false) => {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      (win ? [523.25, 659.25, 783.99] : [660]).forEach((freq, i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = "sine"; osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1); gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.1 + 0.02); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.12);
        osc.connect(gain); gain.connect(ctx.destination); osc.start(ctx.currentTime + i * 0.1); osc.stop(ctx.currentTime + i * 0.1 + 0.14);
      });
    } catch {}
  }, [soundOn]);
  useEffect(() => { if (screen !== "game" || stage !== "active" || secondsLeft <= 0 || timerPaused) return; const id = window.setInterval(() => setSecondsLeft((v) => Math.max(0, v - 1)), 1000); return () => window.clearInterval(id); }, [screen, stage, secondsLeft, timerPaused]);
  useEffect(() => { if (!rulesOpen) return; const f = (e: KeyboardEvent) => { if (e.key === "Escape") setRulesOpen(false); }; window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, [rulesOpen]);
  function tr(p: string[]) { return langMode === "cs" ? p[1] : p[0]; }
  function Bi({ pair, className = "" }: { pair: string[]; className?: string }) {
    if (langMode === "cs") return <span dir="ltr" className={className}>{pair[1]}</span>;
    if (langMode === "ar") return <span dir="rtl" className={className}>{pair[0]}</span>;
    return <span className={`bi ${className}`}><span dir="rtl" className="bi-ar">{pair[0]}</span><span dir="ltr" lang="cs" className="bi-cs">{pair[1]}</span></span>;
  }
  const stopTimeUpSound = useCallback(() => { const a = stopAudioRef.current; if (a) { a.pause(); a.currentTime = 0; stopAudioRef.current = null; } setTimeUpSoundPlaying(false); }, []);
  const playTimeUpSound = useCallback(() => { stopTimeUpSound(); if (!soundOn) return; const a = new Audio(); a.volume = 1; stopAudioRef.current = a; setTimeUpSoundPlaying(true); a.onended = a.onerror = () => { if (stopAudioRef.current === a) stopAudioRef.current = null; setTimeUpSoundPlaying(false); }; a.src = stopAudioUrl; a.play().catch(() => setTimeUpSoundPlaying(false)); }, [soundOn, stopTimeUpSound]);
  useEffect(() => { if (screen === "game" && stage === "active" && secondsLeft === 0 && !timeUpFiredRef.current) { timeUpFiredRef.current = true; playTimeUpSound(); } }, [screen, stage, secondsLeft, playTimeUpSound]);
  function drawWord(pool: WordItem[], level: Difficulty, previous?: WordItem) {
    const source = pool.length ? pool : buildDeck(selectedCats, level);
    const withoutPrevious = previous ? source.filter((item) => !sameWord(item, previous)) : source;
    const candidates = withoutPrevious.length ? withoutPrevious : source;
    return { next: candidates[0], remaining: candidates.slice(1) };
  }
  function prepareRound(pool: WordItem[], level: Difficulty, previous?: WordItem, currentDecks = decks) {
    const { next, remaining } = drawWord(pool, level, previous); if (!next) return;
    setWord(next); setDecks({ ...currentDecks, [level]: remaining }); setMethod(methodPref === "random" ? (Math.random() < 0.5 ? "pantomime" : "drawing") : methodPref); setStage("ready");
    setSecondsLeft(secondsSetting); setCustomSeconds(String(secondsSetting)); setTimerPaused(false); timeUpFiredRef.current = false; stopTimeUpSound(); setShowActiveWord(false); setRoundWinner(null);
  }
  function startGame() {
    stopTimeUpSound(); if (!selectedCats.length) return;
    const freshDecks = Object.fromEntries(difficultyLevels.map((level) => [level, buildDeck(selectedCats, level)])) as Decks;
    setRoundIndex(0); setScores([0, 0]); prepareRound(freshDecks[difficulty], difficulty, undefined, freshDecks); setScreen("game"); window.scrollTo({ top: 0 });
  }
  function nextRound() { setRoundIndex((n) => n + 1); prepareRound(decks[difficulty], difficulty, word); window.scrollTo({ top: 0 }); }
  function changeWord() { prepareRound(decks[difficulty], difficulty, word); }
  function changeRoundDifficulty(level: Difficulty) { if (level === difficulty) return; setDifficulty(level); prepareRound(decks[level], level); }
  function finishGame() { stopTimeUpSound(); beep(true); setScreen("winner"); window.scrollTo({ top: 0 }); }
  function changeTimer(v: number) { const n = Math.max(5, Math.min(600, Math.round(v || 60))); setSecondsSetting(n); setCustomSeconds(String(n)); setSecondsLeft(n); setTimerPaused(false); timeUpFiredRef.current = false; stopTimeUpSound(); }
  function award(w: 0 | 1 | null) { if (stage !== "active") return; setRoundWinner(w); if (w !== null) { setScores((old) => old.map((s, i) => (i === w ? s + 1 : s))); beep(true); } setStage("result"); }
  const methodLabel = method === "pantomime" ? copy.pantomime : copy.drawing, MethodIcon = method === "pantomime" ? Theater : Paintbrush, isTie = scores[0] === scores[1];
  return <div className={`app-shell lang-${langMode}`} dir={langMode === "cs" ? "ltr" : "rtl"}>
    <header className="topbar"><button className="brand" onClick={() => setScreen("setup")}><span className="brand-mark">ك</span><span><strong>{langMode === "cs" ? "Jedno slovo" : "كلمة واحدة"}</strong><small>JEDNO SLOVO</small></span></button><div className="top-actions"><div className="lang-switch"><Languages size={17} /><button className={langMode === "ar" ? "active" : ""} onClick={() => setLangMode("ar")}>ع</button><button className={langMode === "both" ? "active" : ""} onClick={() => setLangMode("both")}>ع + CS</button><button className={langMode === "cs" ? "active" : ""} onClick={() => setLangMode("cs")}>CS</button></div><button className="icon-btn" onClick={() => { if (soundOn) stopTimeUpSound(); setSoundOn(!soundOn); }}>{soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}</button><button className="rules-btn" onClick={() => setRulesOpen(true)}><Bi pair={copy.rulesBtn} /></button></div></header>
    {screen === "setup" && <main><section className="hero-wrap"><div className="hero-copy"><div className="hero-pill"><Users size={16} /><Bi pair={copy.tagline} /></div><h1>{langMode === "cs" ? "Jedno slovo." : "كلمة واحدة."}</h1><p className="hero-sub"><Bi pair={["مثّلها أو ارسمها… والأول يلتقطها يأخذ النقطة!", "Zahraj ji nebo nakresli… tým, který ji uhodne dřív, získá bod!"]} /></p><div className="hero-points"><span>∞</span><Bi pair={["جولات • فريقان • نقطة واحدة لكل جولة", "kol • 2 týmy • 1 bod za kolo"]} /></div></div><div className="hero-visual"><div className="action-card mime-card"><Theater size={56} /><strong>تمثيل</strong><span>Pantomima</span></div><div className="same-chip">نفس الكلمة<br /><small>Stejné slovo</small></div><div className="action-card draw-card"><Paintbrush size={54} /><strong>رسم</strong><span>Kreslení</span></div></div></section>
      <section className="setup-section"><div className="section-heading"><span className="step-num">1</span><div><h2><Bi pair={copy.teamsTitle} /></h2><p><Bi pair={copy.scoreRule} /></p></div></div><div className="team-inputs">{[0, 1].map((i) => <label key={i} className={`team-input team-${i ? "b" : "a"}`}><span>{i ? "B" : "A"}</span><input value={teamNames[i]} onChange={(e) => setTeamNames(i ? [teamNames[0], e.target.value] : [e.target.value, teamNames[1]])} /><small><Bi pair={i ? copy.teamB : copy.teamA} /></small></label>)}</div></section>
      <section className="setup-section"><div className="section-heading split-heading"><div className="heading-inline"><span className="step-num">2</span><div><h2><Bi pair={copy.categoriesTitle} /></h2><p><Bi pair={copy.categoriesSub} /></p></div></div><div className="select-actions"><button onClick={() => setSelectedCats(categories.map((c) => c.id))}>{tr(copy.selectAll)}</button><button onClick={() => setSelectedCats([])}>{tr(copy.clearAll)}</button></div></div><div className="category-grid">{categories.map((c) => { const selected = selectedCats.includes(c.id); return <button key={c.id} className={`category-card ${selected ? "selected" : ""}`} onClick={() => setSelectedCats((o) => (selected ? o.filter((id) => id !== c.id) : [...o, c.id]))}><span className="cat-top"><span className="cat-icon" style={{ backgroundColor: `${c.color}20`, color: c.color }}><CategoryIcon category={c} /></span><span className="check-box">{selected && <Check size={16} />}</span></span><strong>{langMode !== "cs" ? c.ar : c.cs}</strong>{langMode === "both" && <span className="cs-sub">{c.cs}</span>}<small>{wordsForDifficulty(c, difficulty).length} كلمات · slov</small></button>; })}</div><div className="pool-line">{poolCount} <Bi pair={copy.categoryCount} /></div></section>
      <section className="setup-section difficulty-section"><div className="section-heading"><span className="step-num">3</span><div><h2><Bi pair={copy.difficultyTitle} /></h2><p><Bi pair={copy.difficultySub} /></p></div></div><div className="difficulty-grid">{difficultyLevels.map((level) => <button key={level} className={`difficulty-card difficulty-${level} ${difficulty === level ? "active" : ""}`} onClick={() => setDifficulty(level)}><strong><Bi pair={copy[level]} /></strong><span>{categories.filter((c) => selectedCats.includes(c.id)).reduce((sum, c) => sum + wordsForDifficulty(c, level).length, 0)} <Bi pair={copy.categoryCount} /></span></button>)}</div></section>
      <section className="setup-section options-section"><div className="option-block"><h3><Clock3 size={19} /><Bi pair={copy.roundLength} /></h3><div className="choice-row">{[45, 60, 90].map((v) => <button key={v} className={secondsSetting === v ? "active" : ""} onClick={() => setSecondsSetting(v)}>{v}{langMode === "cs" ? "s" : "ث"}</button>)}</div></div><div className="option-block"><h3><Settings2 size={19} /><Bi pair={copy.methodPref} /></h3><div className="choice-row"><button className={methodPref === "random" ? "active" : ""} onClick={() => setMethodPref("random")}><Bi pair={copy.random} /></button><button className={methodPref === "pantomime" ? "active" : ""} onClick={() => setMethodPref("pantomime")}><Bi pair={copy.pantomime} /></button><button className={methodPref === "drawing" ? "active" : ""} onClick={() => setMethodPref("drawing")}><Bi pair={copy.drawing} /></button></div></div></section>
      {!selectedCats.length && <p className="form-error"><Bi pair={copy.needCategory} /></p>}<div className="start-bar"><button className="primary-cta" disabled={!selectedCats.length} onClick={startGame}><Play size={22} /><Bi pair={copy.start} /></button></div></main>}
    {screen === "game" && <main className="game-main"><div className="game-toolbar"><button className="back-btn" onClick={() => setScreen("setup")}><ChevronLeft size={18} /><Bi pair={copy.backSetup} /></button><div className="round-progress"><strong>{langMode === "cs" ? `Kolo ${roundIndex + 1}` : `الجولة ${roundIndex + 1}`}</strong><small>{decks[difficulty].length} <Bi pair={copy.wordsRemaining} /></small></div><button className="end-game-btn" onClick={finishGame}><Trophy size={17} /><Bi pair={copy.endGame} /></button></div><section className="scoreboard">{[0, 1].map((i) => <div key={i} className={`score-team team-${i ? "b" : "a"}`}><span className="score-letter">{i ? "B" : "A"}</span><div><strong>{safeTeamNames[i]}</strong></div><b>{scores[i]}</b></div>)}</section>
      <section className="play-card"><div className="shared-banner"><span><MethodIcon size={19} />{tr(methodLabel)}</span><strong><Bi pair={copy.sameWord} /></strong></div>
        {stage === "ready" && <div className="stage-body"><h2 className="instruction-title"><Bi pair={copy.privateInstruction} /></h2><div className="secret-box hidden-secret"><div className="round-difficulty"><span><Bi pair={copy.wordDifficulty} /></span><div className="round-difficulty-picker">{difficultyLevels.map((level) => <button key={level} data-level={level} className={`difficulty-${level} ${difficulty === level ? "active" : ""}`} onClick={() => changeRoundDifficulty(level)}><Bi pair={copy[level]} /></button>)}</div></div><div className="secret-pattern">؟</div><div className="round-method-picker"><button onClick={() => setMethod("pantomime")}><Bi pair={copy.pantomime} /></button><button onClick={() => setMethod("drawing")}><Bi pair={copy.drawing} /></button></div><button className="primary-cta reveal-btn" onClick={() => setStage("secret")}><Eye size={23} /><Bi pair={copy.reveal} /></button><br /><button className="text-btn" onClick={changeWord}><Bi pair={copy.changeWord} /></button></div></div>}
        {stage === "secret" && <div className="stage-body"><p><Bi pair={copy.lookAway} /></p><div className="secret-box revealed-secret"><h2>{langMode !== "cs" ? word.ar : word.cs}</h2>{langMode === "both" && <p className="word-cs">{word.cs}</p>}</div><button className="primary-cta start-describe" onClick={() => setStage("active")}><Bi pair={copy.hideStart} /></button></div>}
        {stage === "active" && <div className="stage-body active-body"><div className={`timer-ring ${secondsLeft <= 10 ? "urgent" : ""}`}><strong>{secondsLeft}</strong><span>{langMode === "cs" ? "s" : "ث"}</span></div><div className="live-timer-controls"><div className="live-presets">{[30, 45, 60, 90, 120].map((v) => <button key={v} onClick={() => changeTimer(v)}>{v}{langMode === "cs" ? "s" : "ث"}</button>)}<button onClick={() => setTimerPaused(!timerPaused)}>{timerPaused ? "استئناف" : "إيقاف مؤقت"}</button></div><form className="custom-time-form" onSubmit={(e) => { e.preventDefault(); changeTimer(Number(customSeconds)); }}><input type="number" min="5" max="600" value={customSeconds} onChange={(e) => setCustomSeconds(e.target.value)} /><span>ثانية</span><button type="submit">تعيين</button></form></div>{secondsLeft === 0 && <div className="time-up-box"><p className="time-up">توقف!</p><div className="time-sound-actions"><button onClick={stopTimeUpSound}>أوقف الصوت</button><button onClick={playTimeUpSound}>أعد الصوت</button></div></div>}<h2><Bi pair={copy.startDescribing} /></h2><p className="muted-copy"><Bi pair={copy.activeHint} /></p>{showActiveWord && <div className="mini-word">{word.ar} · {word.cs}</div>}<button className="text-btn" onClick={() => setShowActiveWord(!showActiveWord)}><Bi pair={showActiveWord ? copy.hideWord : copy.showWord} /></button><div className="score-buttons"><button className="score-btn team-a" onClick={() => award(0)}><PlusOne /><span>{safeTeamNames[0]}</span></button><button className="score-btn team-b" onClick={() => award(1)}><PlusOne /><span>{safeTeamNames[1]}</span></button></div><button className="no-point-btn" onClick={() => award(null)}><Bi pair={copy.noPoint} /></button></div>}
        {stage === "result" && <div className="stage-body result-body"><h2>{roundWinner !== null ? safeTeamNames[roundWinner] + " +" : <Bi pair={copy.nobodyPoint} />}</h2><div className="result-word"><strong>{langMode !== "cs" ? word.ar : word.cs}</strong></div><button className="primary-cta" onClick={nextRound}><Bi pair={copy.nextRound} /></button></div>}
      </section></main>}
    {screen === "winner" && <main className="winner-main"><section className="winner-card"><div className="winner-trophy"><Trophy size={72} /></div><h1>{isTie ? <Bi pair={copy.tie} /> : safeTeamNames[scores[0] > scores[1] ? 0 : 1]}</h1><div className="final-score-box"><div><span>{safeTeamNames[0]} <b>{scores[0]}</b></span>{" "}—{" "}<span><b>{scores[1]}</b> {safeTeamNames[1]}</span></div></div><div className="winner-actions"><button className="primary-cta" onClick={startGame}><Bi pair={copy.playAgain} /></button><button className="secondary-cta" onClick={() => setScreen("setup")}><Bi pair={copy.newSetup} /></button></div></section></main>}
    {rulesOpen && <div className="modal-backdrop" onClick={() => setRulesOpen(false)}><div className="rules-modal" onClick={(e) => e.stopPropagation()}><h2><Bi pair={copy.rulesTitle} /></h2><ol className="rules-list">{[copy.step1, copy.step2, copy.step3, copy.step4].map((s, i) => <li key={i}><span>{i + 1}</span><Bi pair={s} /></li>)}</ol><button className="primary-cta modal-close" onClick={() => setRulesOpen(false)}><Bi pair={copy.close} /></button></div></div>}
  </div>;
}
function PlusOne(): ReactNode { return <span className="plus-one" dir="ltr">+1</span>; }
export default App;
