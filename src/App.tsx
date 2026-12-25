import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Apple, BookOpen, Check, ChevronLeft, Clock3, Eye, EyeOff, Hammer, Home,
  Languages, Paintbrush, PartyPopper, Play, RotateCcw, Settings2, Shirt,
  Sparkles, Theater, Trophy, Users, Volume2, VolumeX, X, ChefHat,
} from 'lucide-react'
import { categories, type Category, type LangMode, type Method, type WordItem } from './game/content'
import './App.css'

type Stage = 'ready' | 'secret' | 'active' | 'result'
type Screen = 'setup' | 'game' | 'winner'
let stopAudioUrlPromise: Promise<string> | null = null
function getStopAudioUrl(): Promise<string> {
  if (!stopAudioUrlPromise) {
    stopAudioUrlPromise = fetch('./sounds/stop-ar.b64').then((r) => r.text()).then((data) => `data:audio/mpeg;base64,${data.trim()}`)
  }
  return stopAudioUrlPromise
}

const copy = {
  tagline: ['لعبة وصف الكلمات لفرقين', 'Hra popisování slov pro dva týmy'], rulesBtn: ['طريقة اللعب', 'Jak hrát'],
  teamsTitle: ['الفريقان', 'Týmy'], teamA: ['اسم الفريق الأول', 'Název týmu 1'], teamB: ['اسم الفريق الثاني', 'Název týmu 2'],
  categoriesTitle: ['اختر الفئات السهلة', 'Vyber snadné kategorie'],
  categoriesSub: ['كلمات ملموسة وسهلة للتمثيل أو الرسم — لا تحتاج إلى معلومات عامة.', 'Konkrétní slova snadno popsátná gesty nebo kresbou — bez znalostí.'],
  selectAll: ['تحديد الكل', 'Vybrat vše'], clearAll: ['إلغاء الكل', 'Zrušit výběr'], selected: ['فئات مختارة', 'vybrané kategorie'],
  roundLength: ['مدة الجولة', 'Délka kola'], methodPref: ['طريقة الوصف الافتراضية', 'Výchozí způsob popisu'],
  random: ['عشوائي', 'Náhodně'], pantomime: ['تمثيل', 'Pantomima'], drawing: ['رسم', 'Kreslení'],
  start: ['ابدؤوا اللعب — ٥ جولات', 'Spustit hru — 5 kol'], needCategory: ['اختر فئة واحدة على الأقل للبدء.', 'Vyber alespoň jednu kategorii.'],
  scoreRule: ['الإجابة الصحيحة = نقطة واحدة فقط. لا توجد نقاط سالبة.', 'Správná odpověď = 1 bod. Žádné body se neodečítají.'],
  round: ['الجولة', 'Kolo'], sameWord: ['نفس الكلمة للفريقين', 'Stejné slovo pro oba týmy'], representative: ['يمثّل فريقه الآن', 'Hraje za svůj tým'],
  privateInstruction: ['ليقترب ممثلا الفريقين ويشاهدا الكلمة سراً. على بقية اللاعبين ألا ينظروا!', 'Mějte se podívat jen dva hráči — jeden z každého týmu. Ostatní se nedívejte!'],
  reveal: ['أنا الممثلان — أظهر الكلمة', 'Ukázat slovo oběma hráčům'], hideStart: ['حسناً، أخفِ الكلمة وابدؤا!', 'Skrýt slovo a začít!'],
  lookAway: ['احفظا الكلمة الآن ثم اضغطا الزر', 'Zapamatujte si ji a stiskněte tlačítko'], startDescribing: ['الوصف يبدأ الآن!', 'Teď popisujte!'],
  activeHint: ['الممثلان يصفان الكلمة نفسها في الوقت نفسه لفرقهما.', 'Oba hráči současně popisují svým týmům stejné slovo.'],
  guessedFirst: ['أول من يخمّن بشكل صحيح يأخذ نقطة', 'Tým, který uhodne dřív, získá 1 bod'],
  noPoint: ['لا نقاط — الجولة التالية', 'Bez bodu — další kolo'], changeWord: ['كلمة أخرى', 'Jiné slovo'],
  showWord: ['إظهار الكلمة', 'Zobrazit slovo'], hideWord: ['إخفاء الكلمة', 'Skrýt slovo'],
  gotPoint: ['حصل على النقطة!', 'získává bod!'], nobodyPoint: ['انتهت الجولة بدون نقاط', 'Kolo končí bez bodu'],
  nextRound: ['الجولة التالية', 'Další kolo'], seeWinner: ['إعلان الفائز', 'Vyhlásit vítěze'],
  finalWinner: ['الفائز!', 'Vítěz!'], tie: ['تعادل رائع!', 'Skvělá remíza!'], finalScore: ['النتيجة النهائية', 'Konečné skóre'],
  playAgain: ['العب مرّة أخرى', 'Hrát znovu'], newSetup: ['فئات وأسماء جديدة', 'Nové nastavení'], backSetup: ['تغيير الإعدادات', 'Změnit nastavení'],
  sound: ['الصوت', 'Zvuk'], close: ['إغلاق', 'Zavřít'], rulesTitle: ['كيف تُلعب «كلمة واحدة»؟', 'Jak hrát Jedno slovo?'],
  step1: ['في كل جولة يختار الفريقان ممثلاً واحداً لكل فريق.', 'V každém kole si každý tým vybere jednoho hráče.'],
  step2: ['يرى الممثلان نفس الكلمة السرية على الشاشة.', 'Oba hráči společně uvidí stejné tajné slovo.'],
  step3: ['يصفانها في الوقت نفسه لفرقهما بالتمثيل أو بالرسم — دون قول الكلمة نفسها.', 'Současně ji popisují svým týmům pantomimou nebo kresbou — bez říkání samotného slova.'],
  step4: ['الفريق الذي يخمّنها أولاً يحصل على نقطة. بعد ٥ جولات يفوز صاحب النقاط الأكثر.', 'Tým, který ji uhodne jako první, získá bod. Po 5 kolech vyhraje tým s nejvíce body.'],
  drawingNote: ['للرسم: حضّر ورقة وقلماً لكل فريق. لا يُسمح برسم حروف أو كتابة الكلمة.', 'Pro kreslení: připravte oběma týmům papír a tužku. Není dovoleno psát písmena.'],
  categoryCount: ['كلمة في الفئات المختارة', 'slov ve vybraných kategoriích'],
}

function shuffle<T>(items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]] }
  return out
}
function buildDeck(selected: string[]): WordItem[] { return shuffle(categories.filter((c) => selected.includes(c.id)).flatMap((c) => c.words)) }
function CategoryIcon({ category, size = 22 }: { category: Category; size?: number }) {
  const props = { size, strokeWidth: 2.2 }
  switch (category.icon) {
    case 'chef': return <ChefHat {...props} />; case 'home': return <Home {...props} />; case 'shirt': return <Shirt {...props} />
    case 'sparkles': return <Sparkles {...props} />; case 'hammer': return <Hammer {...props} />; case 'apple': return <Apple {...props} />
    case 'ball': return <PartyPopper {...props} />; default: return <BookOpen {...props} />
  }
}

export function App() {
  const [screen, setScreen] = useState<Screen>('setup')
  const [langMode, setLangMode] = useState<LangMode>('both')
  const [soundOn, setSoundOn] = useState(true)
  const [rulesOpen, setRulesOpen] = useState(false)
  const [teamNames, setTeamNames] = useState(['الفريق الأزرق', 'الفريق البرتقالي'])
  const [selectedCats, setSelectedCats] = useState<string[]>(categories.map((c) => c.id))
  const [secondsSetting, setSecondsSetting] = useState(60)
  const [methodPref, setMethodPref] = useState<'random' | Method>('random')
  const [deck, setDeck] = useState<WordItem[]>([])
  const [roundIndex, setRoundIndex] = useState(0)
  const [word, setWord] = useState<WordItem>(categories[0].words[0])
  const [method, setMethod] = useState<Method>('pantomime')
  const [stage, setStage] = useState<Stage>('ready')
  const [scores, setScores] = useState([0, 0])
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [timerPaused, setTimerPaused] = useState(false)
  const [timeUpSoundPlaying, setTimeUpSoundPlaying] = useState(false)
  const timeUpFiredRef = useRef(false)
  const stopAudioRef = useRef<HTMLAudioElement | null>(null)
  const [customSeconds, setCustomSeconds] = useState('60')
  const [showActiveWord, setShowActiveWord] = useState(false)
  const [roundWinner, setRoundWinner] = useState<0 | 1 | null>(null)
  const safeTeamNames = [teamNames[0].trim() || 'الفريق الأزرق', teamNames[1].trim() || 'الفريق البرتقالي']
  const poolCount = useMemo(() => categories.filter((c) => selectedCats.includes(c.id)).reduce((s, c) => s + c.words.length, 0), [selectedCats])

  const beep = useCallback((win = false) => {
    if (!soundOn) return
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      const notes = win ? [523.25, 659.25, 783.99] : [660]
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = 'sine'; osc.frequency.value = freq
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.1); gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.1 + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.12); osc.connect(gain); gain.connect(ctx.destination)
        osc.start(ctx.currentTime + i * 0.1); osc.stop(ctx.currentTime + i * 0.1 + 0.14)
      })
    } catch { /* optional sound */ }
  }, [soundOn])

  useEffect(() => {
    if (screen !== 'game' || stage !== 'active' || secondsLeft <= 0 || timerPaused) return
    const id = window.setInterval(() => setSecondsLeft((v) => Math.max(0, v - 1)), 1000)
    return () => window.clearInterval(id)
  }, [screen, stage, secondsLeft, timerPaused])

  useEffect(() => {
    if (!rulesOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setRulesOpen(false) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [rulesOpen])

  function tr(pair: string[]) { if (langMode === 'ar') return pair[0]; if (langMode === 'cs') return pair[1]; return pair[0] }
  function Bi({ pair, className = '' }: { pair: string[]; className?: string }) {
    if (langMode === 'cs') return <span dir="ltr" className={className}>{pair[1]}</span>
    if (langMode === 'ar') return <span dir="rtl" className={className}>{pair[0]}</span>
    return <span className={`bi ${className}`}><span dir="rtl" className="bi-ar">{pair[0]}</span><span dir="ltr" lang="cs" className="bi-cs">{pair[1]}</span></span>
  }

  const stopTimeUpSound = useCallback(() => {
    const audio = stopAudioRef.current
    if (audio) { audio.pause(); audio.currentTime = 0; stopAudioRef.current = null }
    setTimeUpSoundPlaying(false)
  }, [])
  const playTimeUpSound = useCallback(() => {
    stopTimeUpSound(); if (!soundOn) return
    const audio = new Audio(); audio.volume = 1; stopAudioRef.current = audio; setTimeUpSoundPlaying(true)
    audio.onended = () => { if (stopAudioRef.current === audio) stopAudioRef.current = null; setTimeUpSoundPlaying(false) }
    audio.onerror = () => { if (stopAudioRef.current === audio) stopAudioRef.current = null; setTimeUpSoundPlaying(false) }
    getStopAudioUrl().then((url) => { if (stopAudioRef.current !== audio) return; audio.src = url; return audio.play() }).catch(() => setTimeUpSoundPlaying(false))
  }, [soundOn, stopTimeUpSound])
  useEffect(() => {
    if (screen === 'game' && stage === 'active' && secondsLeft === 0 && !timeUpFiredRef.current) { timeUpFiredRef.current = true; playTimeUpSound() }
  }, [screen, stage, secondsLeft, playTimeUpSound])

  function prepareRound(index: number, currentDeck: WordItem[]) {
    setWord(currentDeck[index % currentDeck.length]); setMethod(methodPref === 'random' ? (Math.random() < .5 ? 'pantomime' : 'drawing') : methodPref)
    setStage('ready'); setSecondsLeft(secondsSetting); setCustomSeconds(String(secondsSetting)); setTimerPaused(false)
    timeUpFiredRef.current = false; stopTimeUpSound(); setShowActiveWord(false); setRoundWinner(null)
  }
  function startGame() {
    stopTimeUpSound(); if (!selectedCats.length) return; const newDeck = buildDeck(selectedCats)
    setDeck(newDeck); setRoundIndex(0); setScores([0, 0]); prepareRound(0, newDeck); setScreen('game'); window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function nextRound() {
    if (roundIndex >= 4) { beep(true); setScreen('winner'); window.scrollTo({ top: 0 }); return }
    const next = roundIndex + 1; setRoundIndex(next); prepareRound(next, deck); window.scrollTo({ top: 0 })
  }
  function changeWord() { if (!deck.length) return; const candidates = deck.filter((i) => i.ar !== word.ar); setWord(candidates[Math.floor(Math.random() * candidates.length)] ?? deck[0]) }
  function changeTimer(value: number) { const safe = Math.max(5, Math.min(600, Math.round(value || 60))); setSecondsSetting(safe); setCustomSeconds(String(safe)); setSecondsLeft(safe); setTimerPaused(false); timeUpFiredRef.current = false; stopTimeUpSound() }
  function award(winner: 0 | 1 | null) { if (stage !== 'active') return; setRoundWinner(winner); if (winner !== null) { setScores((old) => old.map((s, i) => i === winner ? s + 1 : s)); beep(true) } setStage('result') }

  const methodLabel = method === 'pantomime' ? copy.pantomime : copy.drawing
  const MethodIcon = method === 'pantomime' ? Theater : Paintbrush
  const isTie = scores[0] === scores[1]
  const winnerName = isTie ? '' : safeTeamNames[scores[0] > scores[1] ? 0 : 1]

  return <div className={`app-shell lang-${langMode}`} dir={langMode === 'cs' ? 'ltr' : 'rtl'}>
    <header className="topbar">
      <button className="brand" onClick={() => setScreen('setup')}><span className="brand-mark">ك</span><span><strong>{langMode === 'cs' ? 'Jedno slovo' : 'كلمة واحدة'}</strong><small>JEDNO SLOVO</small></span></button>
      <div className="top-actions">
        <div className="lang-switch"><Languages size={17} /><button className={langMode === 'ar' ? 'active' : ''} onClick={() => setLangMode('ar')}>ع</button><button className={langMode === 'both' ? 'active' : ''} onClick={() => setLangMode('both')}>ع + CS</button><button className={langMode === 'cs' ? 'active' : ''} onClick={() => setLangMode('cs')}>CS</button></div>
        <button className="icon-btn" onClick={() => { if (soundOn) stopTimeUpSound(); setSoundOn((v) => !v) }} aria-label={tr(copy.sound)}>{soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}</button>
        <button className="rules-btn" onClick={() => setRulesOpen(true)}><Bi pair={copy.rulesBtn} /></button>
      </div>
    </header>

    {screen === 'setup' && <main>
      <section className="hero-wrap"><div className="hero-copy"><div className="hero-pill"><Users size={16} /><Bi pair={copy.tagline} /></div><h1>{langMode === 'cs' ? 'Jedno slovo.' : 'كلمة واحدة.'}</h1><p className="hero-sub"><Bi pair={['مثّلها أو ارسمها… والأول يلتقطها يأخذ النقطة!', 'Zahraj ji nebo nakresli… tým, který ji uhodne dřív, získá bod!']} /></p><div className="hero-points"><span>5</span><Bi pair={['جولات • فريقان • نقطة واحدة لكل جولة', 'kol • 2 týmy • 1 bod za kolo']} /></div></div>
        <div className="hero-visual" aria-hidden="true"><div className="action-card mime-card"><Theater size={56} /><strong>تمثيل</strong><span>Pantomima</span></div><div className="same-chip">نفس الكلمة<br /><small>Stejné slovo</small></div><div className="action-card draw-card"><Paintbrush size={54} /><strong>رسم</strong><span>Kreslení</span></div></div></section>
      <section className="setup-section"><div className="section-heading"><span className="step-num">1</span><div><h2><Bi pair={copy.teamsTitle} /></h2><p><Bi pair={copy.scoreRule} /></p></div></div><div className="team-inputs">{[0, 1].map((i) => <label key={i} className={`team-input team-${i === 0 ? 'a' : 'b'}`}><span>{i === 0 ? 'A' : 'B'}</span><input value={teamNames[i]} onChange={(e) => setTeamNames(i === 0 ? [e.target.value, teamNames[1]] : [teamNames[0], e.target.value])} /><small><Bi pair={i === 0 ? copy.teamA : copy.teamB} /></small></label>)}</div></section>
      <section className="setup-section"><div className="section-heading split-heading"><div className="heading-inline"><span className="step-num">2</span><div><h2><Bi pair={copy.categoriesTitle} /></h2><p><Bi pair={copy.categoriesSub} /></p></div></div><div className="select-actions"><button onClick={() => setSelectedCats(categories.map((c) => c.id))}>{tr(copy.selectAll)}</button><button onClick={() => setSelectedCats([])}>{tr(copy.clearAll)}</button></div></div>
        <div className="category-grid">{categories.map((c) => { const selected = selectedCats.includes(c.id); return <button key={c.id} className={`category-card ${selected ? 'selected' : ''}`} onClick={() => setSelectedCats((old) => selected ? old.filter((id) => id !== c.id) : [...old, c.id])} aria-pressed={selected}><span className="cat-top"><span className="cat-icon" style={{ backgroundColor: `${c.color}20`, color: c.color }}><CategoryIcon category={c} /></span><span className="check-box">{selected && <Check size={16} />}</span></span><strong>{langMode !== 'cs' ? c.ar : c.cs}</strong>{langMode === 'both' && <span className="cs-sub" dir="ltr">{c.cs}</span>}<small>{c.words.length} كلمات · slov</small></button> })}</div>
        <div className="pool-line"><strong>{poolCount}</strong> <Bi pair={copy.categoryCount} /> · <strong>{selectedCats.length}</strong> <Bi pair={copy.selected} /></div></section>
      <section className="setup-section options-section"><div className="option-block"><h3><Clock3 size={19} /><Bi pair={copy.roundLength} /></h3><div className="choice-row">{[45, 60, 90].map((v) => <button key={v} className={secondsSetting === v ? 'active' : ''} onClick={() => setSecondsSetting(v)}>{v}{langMode === 'cs' ? 's' : 'ث'}</button>)}</div></div><div className="option-block"><h3><Settings2 size={19} /><Bi pair={copy.methodPref} /></h3><div className="choice-row method-choice"><button className={methodPref === 'random' ? 'active' : ''} onClick={() => setMethodPref('random')}><Bi pair={copy.random} /></button><button className={methodPref === 'pantomime' ? 'active' : ''} onClick={() => setMethodPref('pantomime')}><Theater size={18} /><Bi pair={copy.pantomime} /></button><button className={methodPref === 'drawing' ? 'active' : ''} onClick={() => setMethodPref('drawing')}><Paintbrush size={18} /><Bi pair={copy.drawing} /></button></div></div></section>
      {!selectedCats.length && <p className="form-error"><Bi pair={copy.needCategory} /></p>}<div className="start-bar"><button className="primary-cta" disabled={!selectedCats.length} onClick={startGame}><Play size={22} /><Bi pair={copy.start} /></button></div>
    </main>}

    {screen === 'game' && <main className="game-main">
      <div className="game-toolbar"><button className="back-btn" onClick={() => setScreen('setup')}><ChevronLeft size={18} /><Bi pair={copy.backSetup} /></button><div className="round-progress"><span>{langMode === 'cs' ? `Kolo ${roundIndex + 1} z 5` : `الجولة ${roundIndex + 1} من 5`}</span><div className="progress-dots">{[0, 1, 2, 3, 4].map((n) => <i key={n} className={n < roundIndex ? 'done' : n === roundIndex ? 'current' : ''} />)}</div></div></div>
      <section className="scoreboard">{[0, 1].map((i) => <div key={i} className={`score-team team-${i === 0 ? 'a' : 'b'}`}><span className="score-letter">{i === 0 ? 'A' : 'B'}</span><div><strong>{safeTeamNames[i]}</strong></div><b>{scores[i]}</b></div>)}</section>
      <section className={`play-card stage-${stage}`}><div className="shared-banner"><span><MethodIcon size={19} />{tr(methodLabel)}</span><strong><Bi pair={copy.sameWord} /></strong></div>
        {stage === 'ready' && <div className="stage-body"><div className="actors-row"><div className="actor team-a"><span>A</span><div><small>{safeTeamNames[0]}</small><strong><Bi pair={copy.representative} /></strong></div></div><div className="plus-sign">+</div><div className="actor team-b"><span>B</span><div><small>{safeTeamNames[1]}</small><strong><Bi pair={copy.representative} /></strong></div></div></div><h2 className="instruction-title"><Bi pair={copy.privateInstruction} /></h2><div className="secret-box hidden-secret"><div className="secret-pattern">؟</div><div className="round-method-picker"><button className={method === 'pantomime' ? 'active' : ''} onClick={() => setMethod('pantomime')}><Bi pair={copy.pantomime} /></button><button className={method === 'drawing' ? 'active' : ''} onClick={() => setMethod('drawing')}><Bi pair={copy.drawing} /></button></div><button className="primary-cta reveal-btn" onClick={() => { setStage('secret'); beep() }}><Eye size={23} /><Bi pair={copy.reveal} /></button><br /><button className="text-btn" onClick={changeWord}><Bi pair={copy.changeWord} /></button></div></div>}
        {stage === 'secret' && <div className="stage-body"><p className="eyebrow-line"><Bi pair={copy.lookAway} /></p><div className="secret-box revealed-secret"><span className="secret-label"><Bi pair={copy.sameWord} /></span><h2>{langMode !== 'cs' ? word.ar : word.cs}</h2>{langMode === 'both' && <p className="word-cs" dir="ltr">{word.cs}</p>}<div className="big-method"><MethodIcon size={24} /><Bi pair={methodLabel} /></div></div><button className="primary-cta start-describe" onClick={() => setStage('active')}><EyeOff size={22} /><Bi pair={copy.hideStart} /></button></div>}
        {stage === 'active' && <div className="stage-body active-body"><div className={`timer-ring ${secondsLeft <= 10 ? 'urgent' : ''}`}><Clock3 size={22} /><strong>{secondsLeft}</strong><span>{langMode === 'cs' ? 's' : 'ث'}</span></div>
          <div className="live-timer-controls"><div className="live-timer-title"><strong>{langMode === 'cs' ? 'Změnit čas kdykoli' : 'غيّر المؤقت في أي وقت'}</strong></div><div className="live-presets">{[30, 45, 60, 90, 120].map((v) => <button key={v} onClick={() => changeTimer(v)}>{v}{langMode === 'cs' ? 's' : 'ث'}</button>)}<button onClick={() => setTimerPaused((v) => !v)}>{timerPaused ? 'استئناف' : 'إيقاف مؤقت'}</button></div><form className="custom-time-form" onSubmit={(e) => { e.preventDefault(); changeTimer(Number(customSeconds)) }}><input type="number" min="5" max="600" value={customSeconds} onChange={(e) => setCustomSeconds(e.target.value)} /><span>ثانية</span><button type="submit">تعيين</button></form></div>
          {secondsLeft === 0 && <div className="time-up-box"><p className="time-up"><Bi pair={['توقف!', 'STOP!']} /></p><div className="time-sound-actions"><button onClick={stopTimeUpSound} disabled={!timeUpSoundPlaying}><VolumeX size={17} />أوقف الصوت</button><button onClick={playTimeUpSound}><Volume2 size={17} />أعد الصوت</button></div></div>}
          <h2><Bi pair={copy.startDescribing} /></h2><p className="muted-copy"><Bi pair={copy.activeHint} /></p>{showActiveWord && <div className="mini-word"><strong>{word.ar}</strong><span>{word.cs}</span></div>}<button className="text-btn" onClick={() => setShowActiveWord((v) => !v)}><Bi pair={showActiveWord ? copy.hideWord : copy.showWord} /></button><p className="score-callout"><Bi pair={copy.guessedFirst} /></p><div className="score-buttons"><button className="score-btn team-a" onClick={() => award(0)}><PlusOne /><span>{safeTeamNames[0]}</span></button><button className="score-btn team-b" onClick={() => award(1)}><PlusOne /><span>{safeTeamNames[1]}</span></button></div><button className="no-point-btn" onClick={() => award(null)}><Bi pair={copy.noPoint} /></button></div>}
        {stage === 'result' && <div className="stage-body result-body"><div className={`result-badge ${roundWinner === null ? 'no-score' : roundWinner === 0 ? 'team-a' : 'team-b'}`}><Trophy size={42} /></div><h2>{roundWinner !== null ? <>{safeTeamNames[roundWinner]} <Bi pair={copy.gotPoint} /></> : <Bi pair={copy.nobodyPoint} />}</h2><div className="result-word"><strong>{langMode !== 'cs' ? word.ar : word.cs}</strong>{langMode === 'both' && <span dir="ltr">{word.cs}</span>}</div><button className="primary-cta" onClick={nextRound}><Bi pair={roundIndex === 4 ? copy.seeWinner : copy.nextRound} /></button></div>}
      </section>
    </main>}

    {screen === 'winner' && <main className="winner-main"><section className="winner-card"><div className="winner-trophy"><Trophy size={72} /></div><p className="winner-kicker"><Bi pair={isTie ? copy.tie : copy.finalWinner} /></p><h1>{isTie ? <Bi pair={copy.tie} /> : winnerName}</h1>{isTie && <p className="tie-names">{safeTeamNames[0]} &amp; {safeTeamNames[1]}</p>}<div className="final-score-box"><small><Bi pair={copy.finalScore} /></small><div><span>{safeTeamNames[0]} <b>{scores[0]}</b></span><em>—</em><span><b>{scores[1]}</b> {safeTeamNames[1]}</span></div></div><div className="winner-actions"><button className="primary-cta" onClick={startGame}><Bi pair={copy.playAgain} /></button><button className="secondary-cta" onClick={() => setScreen('setup')}><Bi pair={copy.newSetup} /></button></div></section></main>}

    {rulesOpen && <div className="modal-backdrop" onClick={() => setRulesOpen(false)}><div className="rules-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}><div className="modal-head"><h2><Bi pair={copy.rulesTitle} /></h2><button className="icon-btn" onClick={() => setRulesOpen(false)}><X size={22} /></button></div><ol className="rules-list">{[copy.step1, copy.step2, copy.step3, copy.step4].map((step, i) => <li key={i}><span>{i + 1}</span><Bi pair={step} /></li>)}</ol><p className="drawing-note"><Bi pair={copy.drawingNote} /></p><button className="primary-cta modal-close" onClick={() => setRulesOpen(false)}><Bi pair={copy.close} /></button></div></div>}
  </div>
}
function PlusOne(): ReactNode { return <span className="plus-one" dir="ltr">+1</span> }
export default App
