import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, CircleHelp, Clock3, Headphones, Layers3, Lightbulb, Mic, Mic2, Pause, Play, RotateCcw, Send, Sparkles, Volume2, Waves, X, Zap } from 'lucide-react'

const fallbackCards = [
  {id:1,category:'職場商務',zh:'專案進度',hak:'專案進度',sixian:'zongˊ ienˇ gin cu',hailu:'zhungˇ rhienˇ gin ci',example:'這隻專案進度當順。',translation:'這個專案進度很順利。'},
  {id:2,category:'職場商務',zh:'開會討論',hak:'開會討論',sixian:'koi fiˊ toˋ lun',hailu:'koi fuiˇ toˊ lun',example:'下晝兩點來開會討論。',translation:'下午兩點來開會討論。'},
  {id:3,category:'職場商務',zh:'合作夥伴',hak:'合作夥伴',sixian:'foˋ hogˋ foˋ ban',hailu:'foˇ hog foˇ ban',example:'𠊎兜同合作夥伴聯絡。',translation:'我們和合作夥伴聯絡。'},
  {id:4,category:'職場商務',zh:'報告成果',hak:'報告成果',sixian:'bo goˋ sungˇ go',hailu:'bo goˇ sungˇ go',example:'𠊎來報告這禮拜个成果。',translation:'我來報告這週的成果。'},
  {id:5,category:'職場商務',zh:'提案',hak:'提案',sixian:'tiˇ on',hailu:'ti on',example:'這隻提案有幾下合用。',translation:'這個提案很實用。'},
  {id:6,category:'職場商務',zh:'截止日期',hak:'到期日',sixian:'doˋ kiˇ ngid',hailu:'doˇ ki ngid',example:'到期日係禮拜五。',translation:'截止日期是星期五。'},
  {id:7,category:'科技新知',zh:'人工智慧',hak:'人工智慧',sixian:'nginˇ gungˊ zii fi',hailu:'ngin gungˋ zhi fui',example:'人工智慧做得分人較方便。',translation:'人工智慧能讓生活更方便。'},
  {id:8,category:'科技新知',zh:'遠端視訊',hak:'遠距視訊',sixian:'ienˋ kiˊ sii sin',hailu:'rhenˊ kiˋ shi sin',example:'𠊎兜用遠距視訊開會。',translation:'我們用遠端視訊開會。'},
  {id:9,category:'科技新知',zh:'雲端資料',hak:'雲端資料',sixian:'iunˇ tonˊ zi liau',hailu:'rhun tonˋ zii liau',example:'檔案放在雲端資料庫。',translation:'檔案放在雲端資料庫。'},
  {id:10,category:'科技新知',zh:'網路安全',hak:'網路安全',sixian:'miongˋ luˊ on con',hailu:'miongˊ lu on con',example:'網路安全愛細義。',translation:'網路安全要小心。'},
  {id:11,category:'科技新知',zh:'數位工具',hak:'數位工具',sixian:'suˋ viˊ gungˊ ki',hailu:'suˇ vuiˋ gungˋ ki',example:'這兜數位工具當好用。',translation:'這些數位工具很好用。'},
  {id:12,category:'科技新知',zh:'資料備份',hak:'資料備份',sixian:'zi liau piˋ fun',hailu:'zi liau pi fun',example:'重要資料愛記得備份。',translation:'重要資料要記得備份。'},
  {id:13,category:'中級認證必考',zh:'通貨膨脹',hak:'物價起價',sixian:'vudˋ gaˋ hiˋ ga',hailu:'vud gaˇ hiˊ ga',example:'這駁仔物價起價。',translation:'最近物價上漲。'},
  {id:14,category:'中級認證必考',zh:'高鐵通勤',hak:'坐高鐵上班',sixian:'co goˊ tied songˊ ban',hailu:'co goˋ tied shong ban',example:'𠊎逐日坐高鐵上班。',translation:'我每天搭高鐵上班。'},
  {id:15,category:'中級認證必考',zh:'環境保護',hak:'環境保護',sixian:'fanˇ ginˋ boˋ fu',hailu:'fan ginˇ bo fu',example:'大家共下來保護環境。',translation:'大家一起來保護環境。'},
  {id:16,category:'中級認證必考',zh:'健康檢查',hak:'健康檢查',sixian:'kien kongˊ gien ca',hailu:'kien kong gien ca',example:'公司每年有健康檢查。',translation:'公司每年有健康檢查。'},
  {id:17,category:'中級認證必考',zh:'交通方便',hak:'交通方便',sixian:'giauˊ tungˊ fungˋ pien',hailu:'giau tung fung pien',example:'這位交通當方便。',translation:'這裡交通很方便。'},
  {id:18,category:'中級認證必考',zh:'節約能源',hak:'節省能源',sixian:'ziedˋ siangˋ ngienˇ rhien',hailu:'zied siangˊ ngien rhien',example:'隨手關電係節省能源。',translation:'隨手關燈就是節約能源。'},
]
const scenarios = [
  {id:'office', title:'辦公室專案進度匯報', desc:'用客語清楚表達你的工作成果', icon:'▤', tint:'bg-[#e9f0df]', tag:'職場商務', starter:'今晡日个專案進度仰般？'},
  {id:'family', title:'跟長輩聊遠端工作', desc:'把新工作型態說給阿公阿婆聽', icon:'⌂', tint:'bg-[#f5e9da]', tag:'跨世代溝通', starter:'你這站仔係在屋下做事無？'},
  {id:'cafe', title:'咖啡廳點餐與社交', desc:'從點一杯咖啡開始自然開口', icon:'☕', tint:'bg-[#e6e9f4]', tag:'生活會話', starter:'你好，想愛食麼个？'},
]
const lines = [
  {hak:'今晡日天時當好，來去行行啊！', sixian:'gimˊ buˊ tienˊ sii dongˊ hoˋ, loiˇ hi hangˇ hangˇ a!', hailu:'gimˋ buˋ tienˋ shi dongˋ hoˇ, loi hi hang hang a!', zh:'今天天氣很好，出去走走吧！'},
  {hak:'𠊎逐日坐高鐵去臺北上班。', sixian:'ngaiˇ giugˋ ngidˋ co goˊ tiedˋ hiˋ toiˇ bedˋ songˊ banˊ.', hailu:'ngai giug ngid co goˋ tied hi toi bed shong ban.', zh:'我每天搭高鐵去臺北上班。'},
  {hak:'下班過後來食一餐好食个。', sixian:'haˊ banˊ go hoˋ loiˇ siidˋ rhidˋ conˊ hoˋ siidˋ eˋ.', hailu:'ha ban go hoˇ loi siid rhid con hoˇ siid e.', zh:'下班後來吃一頓好吃的吧。'},
]

function speak(text, accent) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text); u.lang = accent === 'sixian' ? 'zh-TW' : 'zh-TW'; u.rate = .84
  window.speechSynthesis.speak(u)
}

function App() {
  const [accent, setAccent] = useState('sixian')
  const [section, setSection] = useState('home')
  const [cards, setCards] = useState(fallbackCards)
  const [progress, setProgress] = useState({})
  const [minutes, setMinutes] = useState(8)
  const [streak] = useState(() => Number(localStorage.getItem('hf-streak') || 7))
  const [cardIndex, setCardIndex] = useState(0)
  const [category, setCategory] = useState('全部')
  const [flipped, setFlipped] = useState(false)
  const [scenario, setScenario] = useState(null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [listening, setListening] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)
  const [quiz, setQuiz] = useState('')
  const [quizDone, setQuizDone] = useState(false)
  const [shadowText, setShadowText] = useState('')

  useEffect(() => {
    fetch('/api/cards').then(r => r.ok ? r.json() : Promise.reject()).then(setCards).catch(() => {})
    fetch('/api/progress').then(r => r.ok ? r.json() : {}).then(setProgress).catch(() => {})
  }, [])
  const filtered = useMemo(() => cards.filter(c => category === '全部' || c.category === category), [cards, category])
  const card = filtered[cardIndex % Math.max(filtered.length, 1)] || fallbackCards[0]
  const pronunciation = accent === 'sixian' ? card.sixian : card.hailu
  const line = lines[lineIndex]
  const linePron = accent === 'sixian' ? line.sixian : line.hailu

  const chooseRating = async rating => {
    const next = {...progress, [card.id]: {...(progress[card.id] || {}), reviews: (progress[card.id]?.reviews || 0) + 1, rating}}
    setProgress(next); setFlipped(false); setMinutes(v => Math.min(15, v + 1)); if (rating !== 'forgot') setCardIndex(i => (i + 1) % Math.max(filtered.length, 1))
    try { const r = await fetch(`/api/progress/${card.id}`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({rating})}); if (r.ok) { const data = await r.json(); setProgress(p => ({...p, [card.id]:data})) } } catch {}
  }
  const startScenario = item => {
    setScenario(item); setFeedback(null)
    const opening = {
      office: {sixian:'gimˊ buˊ eˋ zongˊ ienˇ gin cuˋ anˊ paiˇ zoˋ?', hailu:'gimˋ buˋ e zhongˋ rhienˇ gin ci anˇ pai zo?'},
      family: {sixian:'ngiˇ eˋ zanˋ仔係 doˊ vugˋ haˊ zoˋ sṳˇ moˇ?', hailu:'ngi e zan仔 he do vug ha zo su mo?'},
      cafe: {sixian:'ngiˇ hoˋ, xiangˊ oiˋ siidˋ maˋ geˋ?', hailu:'ngi hoˇ, siong oi siid ma ge?'},
    }
    setMessages([{role:'ai', text:item.starter, roman:opening[item.id]}]); setSection('conversation')
  }
  const sendMessage = async () => {
    if (!draft.trim() || !scenario) return
    const text = draft.trim(); setMessages(m => [...m, {role:'user', text}]); setDraft(''); setMinutes(v => Math.min(15, v + 1))
    let result
    try { const r = await fetch('/api/chat', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scenario:scenario.id,message:text,accent})}); if(r.ok) result = await r.json() } catch {}
    const reply = result?.reply || '𠊎了解！你講得當清楚，還做得加一句細節。'
    setTimeout(() => { setMessages(m => [...m, {role:'ai', text:reply, translation:result?.reply_translation || '我了解！你說得很清楚，還可以再加一句細節。', roman:{sixian:'ngaiˇ liauˋ gaiˋ, ngiˇ gongˊ deˋ dongˊ cingˊ coˊ.', hailu:'ngai liauˊ gai, ngi gong de dong cing co.'}}]); setFeedback(result?.feedback || {title:'敢開口就是好開始',pronunciation:'試著把每個詞尾的聲調唸清楚，語速放慢一點。',alternative:'「當順」可以用來表達很順利。'}) }, 450)
  }
  const startMic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { setDraft(v => v || '𠊎這禮拜完成兩項工作'); return }
    const rec = new SR(); rec.lang = 'zh-TW'; rec.interimResults = false; rec.onresult = e => setDraft(v => `${v}${e.results[0][0].transcript}`); rec.onend = () => setListening(false); rec.onerror = () => setListening(false)
    setListening(true); rec.start()
  }
  const recordShadowing = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { setShadowText('此瀏覽器未支援語音辨識，可先聽音檔練習。'); return }
    const rec = new SR(); rec.lang = 'zh-TW'; rec.interimResults = false
    rec.onresult = e => setShadowText(e.results[0][0].transcript)
    rec.onerror = () => setShadowText('沒有收到語音，請確認麥克風權限後再試一次。')
    rec.start()
  }
  const show = key => { setSection(key); setFeedback(null) }

  return <div className="min-h-screen bg-paper pb-24 text-ink md:pb-8">
    <header className="sticky top-0 z-30 border-b border-[#e9ebe4] bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between px-4 md:px-8">
        <button onClick={() => show('home')} className="flex items-center gap-2.5 text-left">
          <span className="grid h-9 w-9 place-items-center rounded-[13px] bg-leaf text-white"><Waves size={20}/></span>
          <span><span className="block text-[17px] font-extrabold tracking-tight">Hakka<span className="text-leaf">Flow</span></span><span className="block text-[9px] font-semibold tracking-[.22em] text-[#89948c]">客語微學</span></span>
        </button>
        <nav className="hidden items-center gap-1 rounded-full bg-[#edefe8] p-1 md:flex">
          {[['home','今日微學習'],['flashcards','閃卡詞庫'],['listening','聽力練習']].map(([id,label]) => <button key={id} onClick={() => show(id)} className={`rounded-full px-4 py-2 text-[12px] font-semibold transition ${section===id?'bg-white text-ink shadow-sm':'text-[#7b8980] hover:text-ink'}`}>{label}</button>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-1.5 rounded-full bg-[#fff1e9] px-3 py-1.5 text-[12px] font-bold text-[#d37951] sm:flex"><Zap size={14} fill="currentColor"/>{streak} 天</div>
          <button onClick={() => setAccent(a => a === 'sixian' ? 'hailu' : 'sixian')} className="flex items-center gap-1 rounded-full border border-[#e3e7df] bg-white px-2.5 py-2 text-[11px] font-bold shadow-sm sm:px-3"><span className={`h-2 w-2 rounded-full ${accent==='sixian'?'bg-[#63a77a]':'bg-[#deaa4a]'}`}/>{accent==='sixian'?'四縣腔':'海陸腔'}<ChevronDown size={13} className="text-[#89948c]"/></button>
          <button onClick={() => show('profile')} className="grid h-9 w-9 place-items-center rounded-full bg-[#e3ece2] text-[12px] font-bold text-leaf">林</button>
        </div>
      </div>
    </header>

    <main className="mx-auto max-w-[1180px] px-4 pb-6 pt-7 md:px-8 md:pt-9">
      {section === 'home' && <>
        <div className="mb-7 grid gap-5 lg:grid-cols-[1.55fr_.85fr]">
          <section className="relative min-h-[235px] overflow-hidden rounded-[25px] bg-[#173f34] px-6 py-7 text-white md:px-9 md:py-8">
            <div className="absolute -right-9 -top-20 h-64 w-64 rounded-full border border-white/10"/><div className="absolute -right-2 -top-12 h-52 w-52 rounded-full border border-white/10"/>
            <div className="relative z-10 max-w-[500px]"><div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#c6dfce]"><Sparkles size={12}/> 每天一點點，客語更流利</div>
              <h1 className="mb-2 text-[25px] font-bold leading-tight tracking-tight md:text-[31px]">早安，雅婷 <span className="text-[#e4bd7a]">☀</span><br/>今天也來說幾句客語吧。</h1><p className="mb-6 text-[12px] leading-relaxed text-white/60">每天 3–5 分鐘，把「聽得懂」慢慢變成「說得出口」。</p>
              <button onClick={() => document.getElementById('scenario-start')?.scrollIntoView({behavior:'smooth'})} className="inline-flex items-center gap-2 rounded-full bg-[#d9eea5] px-4 py-2.5 text-[12px] font-bold text-[#254438] transition hover:bg-[#e6f6be]">開始今日練習 <ArrowRight size={15}/></button>
            </div><div className="absolute bottom-0 right-5 hidden w-[220px] opacity-85 md:block"><div className="relative h-[160px]"><div className="absolute bottom-0 right-3 h-[135px] w-[135px] rounded-t-full bg-[#d6dfc0]"/><div className="absolute bottom-[98px] right-[49px] h-[66px] w-[62px] rounded-[44%] bg-[#efc9a1]"/><div className="absolute bottom-[54px] right-[36px] h-[85px] w-[88px] rounded-t-[48px] bg-[#bf734d]"/><div className="absolute bottom-[40px] right-[8px] h-[42px] w-[8px] rotate-[-25deg] rounded-full bg-[#efc9a1]"/><div className="absolute bottom-[40px] right-[112px] h-[42px] w-[8px] rotate-[25deg] rounded-full bg-[#efc9a1]"/><div className="absolute bottom-[0px] right-[43px] h-[60px] w-[15px] rounded-b-lg bg-[#263f36]"/><div className="absolute bottom-[0px] right-[91px] h-[60px] w-[15px] rounded-b-lg bg-[#263f36]"/><div className="absolute bottom-[120px] right-[68px] h-1 w-1 rounded-full bg-[#633f2c]"/><div className="absolute bottom-[120px] right-[47px] h-1 w-1 rounded-full bg-[#633f2c]"/></div></div>
          </section>
          <section className="rounded-[25px] border border-[#e9ebe4] bg-white p-5 md:p-6">
            <div className="mb-4 flex items-center justify-between"><div><p className="text-[11px] font-semibold text-[#87938b]">今日學習進度</p><h2 className="mt-1 text-[18px] font-bold">慢慢累積，日日進步</h2></div><span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#f0f5e8] text-[#87a968]"><Clock3 size={19}/></span></div>
            <div className="mb-2 flex items-end justify-between"><span className="text-[12px] text-[#7d8981]">已學習時間</span><span><b className="text-[26px]">{minutes}</b><span className="text-[12px] text-[#96a098]"> / 15 分鐘</span></span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#edf0e9]"><div className="h-full rounded-full bg-[#69a57b] transition-all" style={{width:`${Math.min(100,minutes/15*100)}%`}}/></div>
            <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#f7f8f4] p-3"><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#87938b]"><Zap size={13} className="text-[#e19d58]"/>連續學習</div><b className="text-[20px]">{streak} <small className="text-[11px] font-medium text-[#8d9990]">天</small></b></div><div className="rounded-2xl bg-[#f7f8f4] p-3"><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#87938b]"><Layers3 size={13} className="text-[#83a694]"/>今日閃卡</div><b className="text-[20px]">{Object.keys(progress).length} <small className="text-[11px] font-medium text-[#8d9990]">/ 5 張</small></b></div></div>
          </section>
        </div>

        <section id="scenario-start" className="mb-8"><div className="mb-4 flex items-end justify-between"><div><div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#83a28b]"><span className="h-px w-5 bg-[#83a28b]"/>Speak with confidence</div><h2 className="text-[20px] font-bold tracking-tight">5 分鐘情境對話</h2></div><button onClick={() => show('conversation')} className="flex items-center gap-1 text-[11px] font-bold text-leaf">全部情境 <ArrowRight size={14}/></button></div>
          <div className="grid gap-3 md:grid-cols-3">{scenarios.map((s,i)=><button onClick={()=>startScenario(s)} key={s.id} className="group flex min-h-[130px] items-start gap-4 rounded-[20px] border border-[#e8eae3] bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-[#c9d9ca] hover:shadow-[0_12px_24px_rgba(28,60,43,.06)] md:p-5"><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-[16px] ${s.tint} text-[21px]`}>{s.icon}</span><span className="min-w-0 flex-1"><span className="mb-2 flex items-center justify-between"><span className="rounded-full bg-[#f4f6f1] px-2 py-1 text-[9px] font-semibold text-[#789080]">{s.tag}</span><ArrowUpRight size={15} className="text-[#aab4ab] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf"/></span><b className="block text-[13px] leading-snug">{s.title}</b><span className="mt-1 block text-[10px] text-[#8b968e]">{s.desc}</span></span></button>)}</div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_1fr]"><div className="rounded-[23px] border border-[#e8eae3] bg-white p-5 md:p-6"><div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#edf3e7] text-[#6c9b72]"><BookOpen size={19}/></span><div><p className="text-[10px] text-[#8b968e]">今日推薦詞彙</p><h3 className="text-[15px] font-bold">職場裡的客語</h3></div></div><button onClick={()=>show('flashcards')} className="text-[#97a198]"><ArrowUpRight size={17}/></button></div><div className="rounded-[16px] bg-[#f7f8f4] p-4"><div className="flex items-start justify-between"><div><span className="text-[10px] font-semibold text-[#88a08c]">專案進度</span><p className="mt-1 text-[21px] font-bold">這隻專案進度當順。</p><p className="mt-1 font-mono text-[10px] text-[#809088]">{accent==='sixian'?'zongˊ ienˇ gin cu':'zhungˇ rhienˇ gin ci'}</p></div><button onClick={()=>speak('這隻專案進度當順。',accent)} className="grid h-9 w-9 place-items-center rounded-full bg-white text-leaf shadow-sm"><Volume2 size={16}/></button></div><p className="mt-3 border-t border-[#e9ece5] pt-3 text-[10px] text-[#8b968e]">意思是：這個專案進度很順利。</p></div></div>
          <div className="relative overflow-hidden rounded-[23px] bg-[#e8efe4] p-5 md:p-6"><div className="relative z-10 max-w-[260px]"><div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[9px] font-bold text-[#729478]"><Headphones size={12}/> Listen & Repeat</div><h3 className="mb-1 text-[18px] font-bold">聽一句，跟著說。</h3><p className="mb-4 text-[10px] leading-relaxed text-[#75877a]">用耳朵熟悉客語的節奏，讓開口變成習慣。</p><button onClick={()=>show('listening')} className="rounded-full bg-[#315e49] px-4 py-2 text-[10px] font-bold text-white">前往聽力練習 <ArrowRight size={13} className="ml-1 inline"/></button></div><div className="absolute -bottom-9 -right-3 grid h-44 w-44 place-items-center rounded-full bg-[#d2e1ce]"><div className="grid h-28 w-28 place-items-center rounded-full bg-[#bed3bd]"><div className="grid h-20 w-20 place-items-center rounded-full bg-[#799c7a] text-white"><Headphones size={34}/></div></div></div></div></section>
      </>}

      {section === 'conversation' && <div className="mx-auto max-w-[790px]"><button onClick={()=>show('home')} className="mb-5 flex items-center gap-1 text-[12px] font-semibold text-[#839087]"><ArrowLeft size={15}/> 返回今日學習</button><div className="overflow-hidden rounded-[24px] border border-[#e6eae2] bg-white shadow-sm"><div className="flex items-center justify-between border-b border-[#edf0e9] px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#e8efe4] text-leaf"><Sparkles size={19}/></div><div><b className="block text-[14px]">{scenario?.title || '情境對話練習'}</b><span className="text-[10px] text-[#8b968e]">AI 客語陪練 · {accent==='sixian'?'四縣腔':'海陸腔'}</span></div></div><button onClick={()=>setFeedback({title:'口說表現回饋',pronunciation:'語速自然，試著讓聲調再清楚一些。',alternative:'「當順」可以替換「很順利」，「𠊎來講分你知」可以用來開啟說明。'})} className="rounded-full bg-[#eff5e8] px-3 py-2 text-[10px] font-bold text-leaf">結束並看回饋</button></div>
          <div className="min-h-[380px] space-y-4 bg-[#fafbf8] p-4 md:p-6">{messages.map((m,i)=><div key={i} className={`flex ${m.role==='user'?'justify-end':'justify-start'}`}><div className={`max-w-[84%] rounded-[19px] p-3.5 ${m.role==='user'?'rounded-br-sm bg-[#dcebd7]':'rounded-bl-sm border border-[#edf0e9] bg-white'}`}><div className="flex items-start gap-2"><div><p className="text-[14px] font-semibold leading-relaxed">{m.text}</p>{m.role==='ai'&&<><p className="mt-1 font-mono text-[10px] text-[#83a08a]">{typeof m.roman==='string'?m.roman:m.roman?.[accent]}</p><p className="mt-1 text-[10px] text-[#8b968e]">華語：{m.translation || (scenario?.starter===m.text?(scenario?.id==='office'?'今天的專案進度如何？':scenario?.id==='family'?'你最近是在家工作嗎？':'你好，想點什麼？'):'我了解！你說得很清楚，還可以再加一句細節。')}</p></>}</div>{m.role==='ai'&&<button onClick={()=>speak(m.text,accent)} className="mt-0.5 rounded-full p-1.5 text-[#7ca286] hover:bg-[#f0f5ec]"><Volume2 size={15}/></button>}</div></div></div>)}
            {feedback&&<div className="mx-auto max-w-[470px] rounded-[18px] border border-[#dce8d8] bg-[#f0f6eb] p-4"><div className="mb-2 flex items-center gap-2 text-[12px] font-bold text-[#467455]"><Sparkles size={15}/>{feedback.title}</div><p className="mb-1 text-[11px] leading-relaxed text-[#52675a]"><b>發音建議：</b>{feedback.pronunciation}</p><p className="text-[11px] leading-relaxed text-[#52675a]"><b>道地說法：</b>{feedback.alternative}</p></div>}</div>
          <div className="border-t border-[#edf0e9] p-4"><div className="mb-3 flex items-center justify-between"><button onClick={()=>setFeedback(f=>f?null:{title:'提示詞錦囊',pronunciation:'',alternative:'專案進度 · 完成（做忒）· 下禮拜 · 繼續（續續仔）'})} className="flex items-center gap-1.5 text-[10px] font-bold text-[#829178]"><Lightbulb size={14}/> 提示詞錦囊</button><button onClick={()=>setFeedback({title:'詞彙提示',pronunciation:'',alternative:'專案進度　完成　下禮拜　繼續'})} className="text-[10px] font-semibold text-[#9ca69e]">卡詞了？點我</button></div><div className="flex items-center gap-2"><button onClick={startMic} className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${listening?'recording bg-[#ef795f] text-white':'bg-[#edf3e8] text-leaf'}`}><Mic size={18}/></button><input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMessage()} placeholder="用客語回覆，或按住說話…" className="h-11 min-w-0 flex-1 rounded-full bg-[#f4f6f1] px-4 text-[12px] outline-none placeholder:text-[#a4ada5] focus:ring-2 focus:ring-[#cddfca]"/><button onClick={sendMessage} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-leaf text-white"><Send size={16}/></button></div><p className="mt-2 text-center text-[9px] text-[#a3aca4]">按下麥克風開始語音輸入 · 需要瀏覽器麥克風權限</p></div></div></div>}

      {section === 'flashcards' && <><div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#83a28b]"><span className="h-px w-5 bg-[#83a28b]"/>Smart review</div><h1 className="text-[24px] font-bold">現代客語閃卡庫</h1><p className="mt-1 text-[11px] text-[#88948b]">記住一個詞，就多一個開口的理由。</p></div><div className="flex flex-wrap gap-1.5">{['全部','職場商務','科技新知','中級認證必考'].map(c=><button onClick={()=>{setCategory(c);setCardIndex(0);setFlipped(false)}} key={c} className={`rounded-full px-3 py-2 text-[10px] font-bold ${category===c?'bg-[#315e49] text-white':'bg-white text-[#7f8a82] ring-1 ring-[#e7eae3]'}`}>{c}</button>)}</div></div>
        <div className="mx-auto max-w-[620px]"><div className="mb-3 flex items-center justify-between text-[10px] font-semibold text-[#8b968e]"><span>{card.category} · 第 {cardIndex+1} 張</span><span>{Object.keys(progress).length} 張已複習</span></div><div className="flip-card h-[330px] cursor-pointer" onClick={()=>setFlipped(f=>!f)}><div className={`flip-inner h-full w-full ${flipped?'flipped':''}`}>
          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[26px] border border-[#e5e9e1] bg-white p-8 text-center shadow-[0_15px_35px_rgba(30,58,41,.06)]"><div className="absolute left-5 top-5 rounded-full bg-[#eff4e9] px-3 py-1.5 text-[9px] font-bold text-[#759177]">中文 → 客語</div><span className="mb-5 text-[10px] font-semibold text-[#a0aaa2]">情境例句</span><h2 className="mb-3 text-[30px] font-bold tracking-wide">{card.zh}</h2><p className="text-[13px] text-[#7d8981]">{card.translation}</p><div className="absolute bottom-5 flex items-center gap-1 text-[10px] text-[#a0aaa2]"><RotateCcw size={12}/> 點擊卡片翻面</div></div>
          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-[26px] border border-[#dfe8db] bg-[#f0f6ec] p-8 text-center"><div className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-[9px] font-bold text-[#759177]">{accent==='sixian'?'四縣腔':'海陸腔'}</div><h2 className="mb-3 text-[27px] font-bold">{card.hak}</h2><p className="mb-6 font-mono text-[13px] text-[#66856e]">{pronunciation}</p><div className="w-full rounded-[16px] bg-white/80 p-4"><p className="text-[15px] font-semibold">{card.example}</p><p className="mt-1 text-[10px] text-[#849189]">{card.translation}</p></div><button onClick={e=>{e.stopPropagation();speak(card.example,accent)}} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-leaf shadow-sm"><Volume2 size={14}/> 播放發音</button></div>
        </div></div><div className="mt-5 grid grid-cols-3 gap-2"><button onClick={()=>chooseRating('forgot')} className="rounded-[15px] border border-[#f0d8d0] bg-white py-3 text-[11px] font-bold text-[#c87962] hover:bg-[#fff5f1]">忘記了 <span className="hidden sm:inline">· 本輪重測</span></button><button onClick={()=>chooseRating('hard')} className="rounded-[15px] border border-[#ebdfc4] bg-white py-3 text-[11px] font-bold text-[#b18b4e] hover:bg-[#fffaf0]">有點印象</button><button onClick={()=>chooseRating('known')} className="rounded-[15px] border border-[#d5e6d4] bg-white py-3 text-[11px] font-bold text-[#5d956b] hover:bg-[#f2faf0]">已掌握 <Check size={13} className="ml-1 inline"/></button></div><div className="mt-5 flex justify-center gap-2"><button onClick={()=>{setCardIndex(i=>(i-1+filtered.length)%filtered.length);setFlipped(false)}} className="grid h-9 w-9 place-items-center rounded-full border border-[#e3e8e0] bg-white text-[#819086]"><ArrowLeft size={15}/></button><button onClick={()=>{setCardIndex(i=>(i+1)%filtered.length);setFlipped(false)}} className="grid h-9 w-9 place-items-center rounded-full border border-[#e3e8e0] bg-white text-[#819086]"><ArrowRight size={15}/></button></div></div>
      </>}

      {section === 'listening' && <><div className="mb-6"><div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#83a28b]"><span className="h-px w-5 bg-[#83a28b]"/>Listen & Repeat</div><h1 className="text-[24px] font-bold">客家微影音聽力牆</h1><p className="mt-1 text-[11px] text-[#88948b]">聽一句、跟著說，讓客語住進日常。</p></div><div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]"><div className="overflow-hidden rounded-[24px] bg-[#193d32] text-white"><div className="relative grid aspect-[1.25/1] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_55%_35%,#799b72_0%,#41624b_42%,#193d32_78%)]"><div className="absolute left-0 top-0 h-full w-full opacity-30" style={{backgroundImage:'linear-gradient(115deg,transparent 28%,#c4c99b 29%,transparent 44%),linear-gradient(35deg,transparent 50%,#94aa7d 51%,transparent 74%)'}}/><div className="absolute left-5 top-5 rounded-full bg-black/20 px-3 py-1.5 text-[9px] font-bold backdrop-blur">客庄日常 · 生活篇</div><button onClick={()=>speak(line.hak,accent)} className="relative grid h-14 w-14 place-items-center rounded-full bg-white/90 text-[#28553f] shadow-xl"><Play size={22} fill="currentColor" className="ml-1"/></button><div className="absolute bottom-4 left-5 right-5"><p className="text-[13px] font-bold">跟著阿婆去市場</p><p className="mt-1 text-[9px] text-white/70">模擬播放器 · 點擊播放按鈕聆聽客語句子</p></div></div><div className="p-4"><div className="mb-2 flex justify-between text-[9px] text-white/60"><span>播放進度</span><span>00:18 / 01:24</span></div><div className="h-1 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[32%] rounded-full bg-[#d5e9a6]"/></div><div className="mt-4 flex items-center justify-between"><span className="text-[10px] text-white/70">今日聽力 2 / 5 分鐘</span><button onClick={()=>setMinutes(v=>Math.min(15,v+1))} className="rounded-full bg-white/10 px-3 py-1.5 text-[9px] font-bold">完成聆聽 +1 分</button></div></div></div>
          <div className="rounded-[24px] border border-[#e7eae3] bg-white p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-[#90a193]">逐句點讀與複誦</p><h2 className="mt-1 text-[16px] font-bold">跟著說，自然就記得</h2></div><span className="rounded-full bg-[#f0f5ea] px-2.5 py-1 text-[9px] font-bold text-[#7c9a7d]">{accent==='sixian'?'四縣腔':'海陸腔'}</span></div><div className="space-y-2">{lines.map((l,i)=><button key={i} onClick={()=>{setLineIndex(i);speak(l.hak,accent)}} className={`flex w-full items-start gap-3 rounded-[15px] p-3 text-left transition ${lineIndex===i?'bg-[#eef5e9] ring-1 ring-[#d9e7d3]':'bg-[#f8f9f6] hover:bg-[#f2f5ef]'}`}><span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${lineIndex===i?'bg-leaf text-white':'bg-white text-[#99a49b]'}`}><span className="text-[10px]">{i+1}</span></span><span className="min-w-0 flex-1"><b className="block text-[12px]">{l.hak}</b><span className="mt-1 block truncate font-mono text-[9px] text-[#87a08c]">{accent==='sixian'?l.sixian:l.hailu}</span><span className="mt-1 block text-[9px] text-[#959f97]">{l.zh}</span></span><span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[#6f9978]"><Volume2 size={14}/></span></button>)}</div>
            <div className="mt-4 grid grid-cols-2 gap-2"><button onClick={recordShadowing} className="flex items-center justify-center gap-2 rounded-[13px] bg-[#315e49] py-3 text-[10px] font-bold text-white"><Mic2 size={14}/> 錄音跟讀比對</button><button onClick={()=>{setQuizDone(false);setQuiz('')}} className="flex items-center justify-center gap-2 rounded-[13px] border border-[#e4e9df] bg-white py-3 text-[10px] font-bold text-[#617c68]"><CircleHelp size={14}/> 關鍵字聽打</button></div>
            {shadowText&&<div className="mt-2 rounded-[12px] bg-[#eff5e9] px-3 py-2 text-[10px] text-[#55745e]">辨識結果：{shadowText} <span className="ml-1 font-bold">{shadowText===line.hak?'✓ 很接近！':'再聽一次並留意詞尾聲調。'}</span></div>}
            <div className="mt-4 rounded-[15px] bg-[#f7f8f4] p-3"><p className="mb-2 text-[10px] font-bold text-[#78867c]">聽一句，填入關鍵字</p><p className="mb-2 text-[12px] font-semibold">𠊎逐日坐高鐵去＿＿上班。</p><div className="flex gap-2"><input value={quiz} onChange={e=>{setQuiz(e.target.value);setQuizDone(false)}} placeholder="輸入聽到的詞" className="min-w-0 flex-1 rounded-[10px] border border-[#e6eae2] bg-white px-3 py-2 text-[10px] outline-none focus:border-[#a8c8a8]"/><button onClick={()=>setQuizDone(true)} className="rounded-[10px] bg-[#e6eee1] px-3 text-[10px] font-bold text-leaf">檢查</button></div>{quizDone&&<p className={`mt-2 text-[10px] font-semibold ${quiz.includes('臺北')||quiz.includes('台北')?'text-[#579267]':'text-[#c27f5e]'}`}>{quiz.includes('臺北')||quiz.includes('台北')?'答對了！關鍵字是「臺北」。':'再聽一次看看，答案是「臺北」。'}</p>}</div>
          </div></div></>}

      {section === 'profile' && <div className="mx-auto max-w-[650px] rounded-[24px] border border-[#e7eae3] bg-white p-6"><button onClick={()=>show('home')} className="mb-5 flex items-center gap-1 text-[12px] font-semibold text-[#839087]"><ArrowLeft size={15}/> 返回</button><div className="mb-5 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-[#e3ece2] text-[22px] font-bold text-leaf">林</div><div><h1 className="text-[20px] font-bold">林雅婷</h1><p className="text-[11px] text-[#89958c]">客語中級認證準備中</p></div></div><div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#f7f8f4] p-4"><p className="text-[10px] text-[#89958c]">連續學習</p><b className="mt-1 block text-[24px]">{streak} 天 🔥</b></div><div className="rounded-2xl bg-[#f7f8f4] p-4"><p className="text-[10px] text-[#89958c]">學習腔調</p><b className="mt-1 block text-[18px]">{accent==='sixian'?'四縣腔':'海陸腔'}</b></div></div><button onClick={()=>setAccent(a=>a==='sixian'?'hailu':'sixian')} className="mt-4 w-full rounded-xl bg-[#315e49] py-3 text-[12px] font-bold text-white">切換腔調</button></div>}
    </main>

    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e8ebe4] bg-white/95 px-3 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden"><div className="mx-auto flex max-w-[520px] justify-around">{[['home',Waves,'今日'],['flashcards,',Layers3,'閃卡'],['listening',Headphones,'聽力']].map(([id,Icon,label])=><button key={label} onClick={()=>show(id==='flashcards,'?'flashcards':id)} className={`flex min-w-[66px] flex-col items-center gap-1 py-1 text-[9px] font-semibold ${section===(id==='flashcards,'?'flashcards':id)?'text-leaf':'text-[#a0aaa2]'}`}><Icon size={19}/>{label}</button>)}<button onClick={()=>show('conversation')} className={`flex min-w-[66px] flex-col items-center gap-1 py-1 text-[9px] font-semibold ${section==='conversation'?'text-leaf':'text-[#a0aaa2]'}`}><Mic2 size={19}/>開口說</button></div></nav>
    <footer className="hidden pb-5 pt-2 text-center text-[9px] text-[#a0aaa2] md:block">HakkaFlow · 每天 5 分鐘，客語更靠近生活</footer>
  </div>
}

export default App
