import { useEffect, useRef, useState } from 'react'
import type { FormEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const chapters = ['A celebração', 'Uma mensagem especial', 'O que te faz especial', 'Um agradecimento', 'Contrato de amizade', 'É oficial']
const details = [
  ['spark', 'O seu jeito', 'Você tem um jeito só seu de deixar tudo mais leve. Adoro como, com você, até uma conversa que começa do nada vira a melhor parte do dia.'],
  ['smile', 'As nossas risadas', 'Minhas risadas favoritas são as nossas em call: a gente já nem lembra por que começou a rir, mas é só ouvir a risada da outra que começa tudo de novo.'],
  ['moon', 'Sua companhia', 'Com você, não precisa ter programa, motivo ou assunto. Até dividir o silêncio é gostoso quando a companhia é a sua.'],
  ['heart', 'Sua importância', 'Você faz diferença na minha vida de um jeito tão bonito. Tem dias em que só saber que posso te procurar já muda tudo.'],
  ['star', 'O que eu admiro em você', 'Admiro sua força, sua sensibilidade e esse jeito tão seu de cuidar de quem você ama. Espero que você consiga se enxergar com o mesmo carinho com que eu te vejo.'],
] as const
const thanks = ['por cada risada que você me proporcionou.', 'por cada conversa, até aquelas sem sentido algum.', 'por estar presente nos pequenos momentos.', 'por ser exatamente quem você é.', 'por tornar tantos momentos mais especiais.', 'por fazer parte da minha história.']
const clauses = [
  'Compromisso de continuar compartilhando risadas, conversas aleatórias e momentos inesquecíveis.',
  'Obrigatoriedade de continuar sendo essa pessoa incrível.',
  'Direito permanente a apoio, carinho, conselhos e companhia.',
  'Compromisso de criar novas memórias e colecionar histórias juntas.',
  'A amizade não possui prazo de validade, podendo ser renovada automaticamente todos os anos.',
  'Compromisso de me dar todos os abraços do mundo, especialmente aqueles bem apertados que fazem a saudade passar.',
  'Permissão pra eu cuidar de você pra sempre, do jeitinho que você precisar. Nos dias bons e nos difíceis, vou estar aqui sempre que você precisar de mim.',
  'Juramos nos amar pra sempre, do nosso jeitinho: de perto, de longe e em todas as versões de nós que a vida ainda vai trazer.',
]
const ease = [0.22, 1, 0.36, 1] as const
const fraction = (n: number) => {
  const value = Math.sin(n * 127.1 + 8.9) * 43758.5453
  return value - Math.floor(value)
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    spark: <><path d="M12 2c0 6.2 3.8 10 10 10-6.2 0-10 3.8-10 10 0-6.2-3.8-10-10-10 6.2 0 10-3.8 10-10Z"/><path d="M20 2v5m-2.5-2.5h5"/></>,
    arrow: <path d="M3.5 12h16m-5.5-5.5 5.5 5.5-5.5 5.5"/>,
    back: <path d="M20.5 12h-16M10 6.5 4.5 12l5.5 5.5"/>,
    heart: <path d="M20.8 8.8c0 4.2-8.8 9.7-8.8 9.7S3.2 13 3.2 8.8A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.8 1.9Z"/>,
    smile: <><circle cx="12" cy="12" r="8.5"/><path d="M8.5 13.5a4 4 0 0 0 7 0M9 9.5h.01m6 0h.01"/></>,
    moon: <path d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.5 8.5 0 1 0 10.7 10.7Z"/>,
    star: <path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.1-5.5-2.9-5.5 2.9 1.1-6.1-4.5-4.4 6.2-.9Z"/>,
    mail: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    plus: <path d="M5 12h14m-7-7v14"/>,
    minus: <path d="M5 12h14"/>,
    pen: <path d="m4 20 4.8-1 11-11-4-4-11 11L4 20Zm9.6-13.6 4 4"/>,
    check: <path d="m5 12 4.5 4.5L19 7"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const fireworks = [
  [244, 257, 205, 1, 'violet'], [1121, 640, 235, 2, 'pink'],
  [1105, 181, 108, 3, 'violet'], [171, 680, 111, 4, 'violet'],
  [1361, 335, 76, 5, 'pink'], [383, 730, 62, 6, 'pink'],
] as const

function Firework({ x, y, radius, seed, color, still }: { x: number; y: number; radius: number; seed: number; color: string; still: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g initial={false} animate={still ? { opacity: seed < 3 ? .88 : .48 } : { scale: [.92, 1.055, 1.1, .92], opacity: [.74, 1, .4, .74].map(v => v * (seed < 3 ? 1 : .64)) }} transition={{ duration: 6 + seed * .83, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '0px 0px' }}>
        <circle r={radius * .65} fill={`url(#bloom-${color})`} opacity=".47"/>
        {Array.from({ length: seed < 3 ? 56 : 32 }, (_, i) => {
          const count = seed < 3 ? 56 : 32
          const n = seed * 200 + i * 3
          const angle = (i + fraction(n) * .85) / count * Math.PI * 2
          const r = radius * (.45 + fraction(n + 1) * .55)
          const dx = Math.cos(angle) * r
          const dy = Math.sin(angle) * r
          const bend = r * (.04 + fraction(n + 5) * .12)
          const stroke = ['#f2d6ff', color === 'pink' ? '#ed9df3' : '#ac72ff', '#9a65eb'][i % 3]
          return <g key={i} opacity={.34 + fraction(n + 3) * .6}>
            <path d={`M ${dx * .1} ${dy * .1} Q ${dx * .57} ${dy * .57 - bend * .5} ${dx} ${dy + bend}`} stroke={stroke} strokeWidth={.45 + fraction(n + 2) * .85} fill="none" strokeDasharray={i % 4 === 0 ? '1 3 8 2' : undefined}/>
            <circle cx={dx} cy={dy + bend} r={.65 + fraction(n + 3) * .95} fill={stroke}/>
            <circle cx={dx * 1.11} cy={dy * 1.11 + bend * 1.2} r={.42 + fraction(n + 2) * .55} fill={stroke} opacity=".65"/>
          </g>
        })}
        <circle r="3.2" fill="#f5deff" filter="url(#soft-glow)"/>
        <circle r="1.6" fill="#fff4ff"/>
      </motion.g>
    </g>
  )
}

function Sky({ stage }: { stage: number }) {
  const still = !!useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 28, damping: 23 })
  const y = useSpring(my, { stiffness: 28, damping: 23 })
  useEffect(() => {
    if (still) return
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mx.set((e.clientX / window.innerWidth - .5) * 16)
      my.set((e.clientY / window.innerHeight - .5) * 12)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [still, mx, my])
  const celebration = stage === 0 || stage === 5
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,#24103f_0%,transparent_43%),radial-gradient(ellipse_at_83%_77%,#2a1043_0%,transparent_46%),radial-gradient(ellipse_at_50%_50%,#160d26_0%,#08060d_66%)]"/>
      <motion.svg className="absolute -inset-[2%] h-[104%] w-[104%]" style={still ? undefined : { x, y }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="bloom-violet"><stop stopColor="#bf7cff" stopOpacity=".52"/><stop offset="1" stopColor="#874cf4" stopOpacity="0"/></radialGradient>
          <radialGradient id="bloom-pink"><stop stopColor="#e280ff" stopOpacity=".6"/><stop offset="1" stopColor="#b451ea" stopOpacity="0"/></radialGradient>
          <filter id="soft-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter>
        </defs>
        {Array.from({ length: 250 }, (_, i) => {
          const x = fraction(i * 4) * 1440
          const y = fraction(i * 4 + 1) * 900
          const bright = i % 13 === 0
          return <g key={i} opacity={.2 + fraction(i * 4 + 2) * .68}>
            <circle cx={x} cy={y} r={bright ? 1.55 : .33 + fraction(i + 3) * .84} fill={i % 3 ? '#d5b3ff' : '#fff0ff'} className={bright ? 'animate-twinkle' : undefined} style={bright ? { animationDelay: `${-i * .43}s` } : undefined}/>
            {bright && <path d={`M${x - 4} ${y}h8m-4 -4v8`} stroke="#d6a8ff" strokeWidth=".52"/>}
          </g>
        })}
        <AnimatePresence>
          {stage === 0 && <motion.g key="fireworks" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: still ? 0 : .35 }}>
            {fireworks.map(([x, y, radius, seed, color]) => <Firework key={seed} {...{ x, y, radius, seed, color, still }}/>)}
          </motion.g>}
        </AnimatePresence>
      </motion.svg>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#08060d55_0%,transparent_60%,#08060d60_100%)]"/>
      {celebration && <svg className="absolute left-1/2 top-1/2 w-[min(113%,760px)] -translate-x-1/2 -translate-y-1/2 overflow-visible text-[#bd8cff]" viewBox="0 0 760 450">
        <g transform="rotate(-12 380 225)" fill="none" stroke="currentColor">
          <ellipse cx="380" cy="225" rx="355" ry="164" opacity=".15"/>
          <ellipse cx="380" cy="225" rx="375" ry="189" opacity=".12" strokeDasharray="2 7"/>
          <ellipse cx="380" cy="225" rx="315" ry="210" opacity=".09"/>
        </g>
        {[[44, 246], [698, 143], [626, 371], [199, 62]].map(([x, y], i) => <path key={x} transform={`translate(${x} ${y}) scale(${i === 0 ? 1.3 : .8})`} className="animate-twinkle" fill="#e7cfff" d="M0-8Q1-1 8 0Q1 1 0 8Q-1 1-8 0Q-1-1 0-8Z"/>)}
      </svg>}
      {stage === 5 && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#a250e638,transparent_57%)]"/>}
      {stage === 4 && <div className="absolute inset-0 bg-night/45 backdrop-blur-[3px]"/>}
    </div>
  )
}

function Action({ children, onClick, type = 'button', dark = false, icon = 'arrow' }: { children: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; dark?: boolean; icon?: string }) {
  return <motion.button type={type} onClick={onClick} whileTap={{ scale: .97 }} className={`group inline-flex min-h-13 max-w-full items-center justify-center gap-4 rounded-full border px-6 py-3 text-center text-sm font-extrabold tracking-[.12em] uppercase transition duration-300 hover:-translate-y-0.5 sm:px-8 ${dark ? 'border-[#4e237c] bg-[#4e237c] text-white hover:bg-[#622c96]' : 'border-[#ecd9ff] bg-linear-to-b from-[#e5d0ff] to-[#b585f3] text-[#210c39] shadow-[inset_0_1px_0_#fff9]'}`}>
    {children}<span className="shrink-0 transition-transform group-hover:translate-x-1"><Icon name={icon} size={18}/></span>
  </motion.button>
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="flex items-center justify-center gap-3 text-center text-sm font-bold tracking-[.19em] text-lavender uppercase sm:gap-4">
    <span className="hidden h-px w-8 bg-linear-to-r from-transparent to-lilac/65 min-[380px]:block sm:w-11"/>{children}<span className="hidden h-px w-8 bg-linear-to-l from-transparent to-lilac/65 min-[380px]:block sm:w-11"/>
  </div>
}

function Ornament() {
  return <div aria-hidden="true" className="mx-auto flex w-fit items-center gap-3 text-lilac">
    <span className="h-1 w-1 rounded-full bg-current"/><span className="drop-shadow-[0_0_13px_#c89aff]"><Icon name="spark" size={30}/></span><span className="h-1 w-1 rounded-full bg-current"/>
  </div>
}

const heading = 'font-celebration text-[clamp(2rem,6vw,4.8rem)] leading-[1.05] font-semibold tracking-[-.055em] text-balance text-[#fff6ff]'
const glass = 'border border-[#c396ff]/25 bg-[#180f28]/85 shadow-[inset_0_1px_0_#e5c8ff16,0_16px_48px_#08050e66] backdrop-blur-md'

function Reveal({ children, delay = 0, className, inline = false }: { children: ReactNode; delay?: number; className?: string; inline?: boolean }) {
  const still = useReducedMotion()
  const Element = inline ? motion.span : motion.div
  return <Element className={className} initial={still ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={still ? { duration: 0 } : { duration: .76, delay, ease }}>{children}</Element>
}

function DetailCards() {
  const [open, setOpen] = useState<number[]>([])
  return <div className="mx-auto mt-8 grid max-w-4xl items-start gap-3 text-left sm:grid-cols-2">
    {details.map(([icon, title, message], i) => {
      const expanded = open.includes(i)
      return <Reveal key={title} delay={.08 * i} className={i === details.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-6px)]' : ''}>
        <div className={`${glass} rounded-2xl transition-colors hover:border-lilac/70`}>
          <button id={`detail-button-${i}`} type="button" aria-expanded={expanded} aria-controls={`detail-${i}`} onClick={() => setOpen(previous => expanded ? previous.filter(n => n !== i) : [...previous, i])} className="flex min-h-18 w-full items-center gap-3 rounded-2xl px-4 py-3 text-left sm:px-5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-lilac/30 bg-lilac/10 text-lavender"><Icon name={icon} size={18}/></span>
            <span className="min-w-0 flex-1 font-semibold"><span className="mr-2 text-sm text-lavender">{String(i + 1).padStart(2, '0')} —</span>{title}</span>
            <span className="shrink-0 text-lavender"><Icon name={expanded ? 'minus' : 'plus'} size={17}/></span>
          </button>
          <div id={`detail-${i}`} role="region" aria-labelledby={`detail-button-${i}`} hidden={!expanded}>
            {expanded && <Reveal><p className="border-t border-lilac/20 px-5 py-4 leading-relaxed text-[#eadcf7]">{message}</p></Reveal>}
          </div>
        </div>
      </Reveal>
    })}
  </div>
}

type Point = [number, number]

function Contract({ signed, onSign, next }: { signed: boolean; onSign: (signature: string) => void; next: () => void }) {
  const [mode, setMode] = useState<'name' | 'draw'>('name')
  const [name, setName] = useState('')
  const [strokes, setStrokes] = useState<Point[][]>([])
  const [error, setError] = useState('')
  const pointer = useRef<number | null>(null)
  const nameField = useRef<HTMLInputElement>(null)
  const pad = useRef<SVGSVGElement>(null)
  const finish = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()

  useEffect(() => { if (signed) finish.current?.focus() }, [signed])

  function point(e: ReactPointerEvent<SVGSVGElement>): Point {
    const bounds = e.currentTarget.getBoundingClientRect()
    return [((e.clientX - bounds.left) / bounds.width) * 600, ((e.clientY - bounds.top) / bounds.height) * 110]
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (mode === 'name' && !name.trim()) {
      setError('Escreva seu nome para assinar.')
      nameField.current?.focus()
      return
    }
    if (mode === 'draw' && !strokes.some(line => line.length > 1 && line.some(([x, y]) => Math.hypot(x - line[0][0], y - line[0][1]) > 4))) {
      setError('Desenhe sua assinatura ou escolha a opção de escrever seu nome.')
      pad.current?.focus()
      return
    }
    setError('')
    onSign(mode === 'name' ? name.trim() : '')
  }

  return <div className="relative mx-auto max-w-[780px] overflow-hidden rounded-[5px] border border-[#ede1f4] bg-linear-to-br from-[#fffaf0] via-[#faf3ee] to-[#f1e6f1] px-5 py-9 text-[#321e42] shadow-[0_28px_100px_#06030be0] sm:px-14 sm:py-12">
    <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-[#603d742b]"/>
    <header className="relative text-center">
      <span className="mx-auto mb-2 grid size-10 place-items-center rounded-full border border-[#704397]/50 text-[#633590]"><Icon name="pen" size={19}/></span>
      <p className="text-sm font-extrabold tracking-[.15em] text-[#613582] uppercase">Edição especial · 01</p>
      <h1 tabIndex={-1} data-chapter-title className="mt-2 font-celebration text-[clamp(1.85rem,5vw,3.25rem)] leading-[1.06] font-semibold tracking-[-.045em] text-balance">Contrato Oficial de Amizade</h1>
      <p className="mt-3 text-sm font-semibold leading-relaxed text-[#5c436e]">Documento de renovação de amizade por tempo indeterminado.</p>
    </header>
    <ol className="my-7 space-y-3.5 border-y border-[#673583]/25 py-6 text-left text-sm leading-relaxed sm:my-9 sm:py-7">
      {clauses.map((clause, i) => <li key={clause}><strong className="font-extrabold text-[#592c7b]">CLÁUSULA 0{i + 1} — </strong>{clause}</li>)}
    </ol>
    <form onSubmit={submit}>
      <p className="mb-6 text-center font-celebration text-lg leading-snug font-semibold italic text-balance sm:mb-8 sm:text-xl">“Declaro que aceito fazer parte da sua vida e te amar pra sempre.”</p>
      {!signed && <div className="mb-5 flex flex-wrap gap-x-3 gap-y-2.5 sm:mb-6" role="group" aria-label="Modo de assinatura">
        {([['name', 'Escrever nome'], ['draw', 'Desenhar assinatura']] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => { setMode(value); setError('') }} className={`min-h-11 rounded-full border px-3 text-sm font-bold sm:px-4 ${mode === value ? 'border-[#592c7b] bg-[#592c7b] text-white' : 'border-[#9c7bab] text-[#592c7b] hover:bg-[#eee1f3]'}`}>{label}</button>)}
      </div>}
      {mode === 'name' ? <label className="block text-left text-sm font-bold text-[#56316e]">Nome da signatária
        <input ref={nameField} value={name} readOnly={signed} onChange={e => { setName(e.target.value); setError('') }} placeholder="Escreva seu nome aqui" maxLength={90} aria-invalid={!!error} aria-describedby={error ? 'signature-error' : undefined} className="mt-2.5 block min-h-14 w-full rounded-md border border-[#a384b2] bg-white/55 px-4 text-base text-[#321e42] placeholder:text-[#6b557a]"/>
      </label> : <div>
        <svg ref={pad} role="img" tabIndex={signed ? -1 : 0} aria-label="Área para desenhar a assinatura com mouse ou toque. Para digitar, escolha Escrever nome." viewBox="0 0 600 110" preserveAspectRatio="none" className="h-28 w-full touch-none rounded-md border border-[#a384b2] bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-32"
          onPointerDown={e => {
            if (signed || e.button !== 0 || pointer.current !== null) return
            const p = point(e)
            pointer.current = e.pointerId
            e.currentTarget.setPointerCapture(e.pointerId)
            setStrokes(lines => [...lines, [p]])
            setError('')
          }}
          onPointerMove={e => {
            if (pointer.current !== e.pointerId || signed) return
            const p = point(e)
            setStrokes(lines => [...lines.slice(0, -1), [...lines[lines.length - 1], p]])
          }}
          onLostPointerCapture={e => { if (pointer.current === e.pointerId) pointer.current = null }}>
          {strokes.map((line, i) => <path key={i} d={`M${line.map(p => p.join(',')).join(' L')}`} fill="none" stroke="#602886" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>)}
        </svg>
        {!signed && <button type="button" onClick={() => { pointer.current = null; setStrokes([]); setError('') }} className="mt-2 min-h-11 px-2 text-sm font-bold text-[#592c7b] underline underline-offset-4">Limpar desenho</button>}
      </div>}
      {error && <p id="signature-error" role="alert" className="mt-2 text-sm font-bold text-[#86274e]">{error}</p>}
      {!signed && <div className="mt-7 text-center sm:mt-9"><Action type="submit" dark icon="pen">Assinar contrato</Action></div>}
    </form>
    {signed && <div ref={finish} tabIndex={-1} className="relative mt-7 text-center sm:mt-9">
      <motion.div initial={still ? false : { scale: 1.65, rotate: -17, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }} transition={{ duration: still ? 0 : .35, ease }} className="mx-auto w-fit rounded-md border-4 border-double border-[#6f2da1] px-4 py-1 text-xl font-extrabold tracking-widest text-[#6f2da1]">APROVADO!</motion.div>
      <p role="status" className="mt-4 mb-3 text-sm font-bold leading-relaxed">Contrato oficialmente renovado. Sem possibilidade de cancelamento.</p>
      <Action onClick={next} dark>Celebrar</Action>
    </div>}
  </div>
}

function CelebrationParticles({ burst }: { burst: boolean }) {
  const still = useReducedMotion()
  if (still) return null
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
    {Array.from({ length: burst ? 86 : 48 }, (_, i) => {
      const angle = fraction(i * 7) * Math.PI * 2
      const radius = 12 + fraction(i * 7 + 1) * 54
      return <motion.i key={i} className={`absolute top-1/2 left-1/2 shadow-[0_0_9px_#c591ff] ${burst ? 'size-1.5 rounded-full' : 'h-2 w-1 rounded-xs'}`} style={{ background: ['#b78aff', '#dcc7ff', '#8f49db', '#fff0ff'][i % 4] }} initial={{ x: 0, y: 0, opacity: 0 }} animate={{ x: `${Math.cos(angle) * radius}vw`, y: `${Math.sin(angle) * radius + (burst ? 0 : 20)}vh`, rotate: 200 + 4 * i, opacity: [0, .95, 0] }} transition={{ duration: (burst ? .55 : 1.8) + fraction(i + 4), delay: burst ? 0 : fraction(i + 8) * .5, ease }}/>
    })}
  </div>
}

export default function App() {
  const [stage, setStage] = useState(0)
  const [approval, setApproval] = useState<{ signature: string } | null>(null)
  const [burst, setBurst] = useState(false)
  const [locked, setLocked] = useState(false)
  const still = useReducedMotion()
  const main = useRef<HTMLElement>(null)

  function go(next: number) {
    if (locked || next === stage) return
    setLocked(true)
    if (next === 0) setApproval(null)
    setBurst(stage === 4 && next === 5)
    setStage(next)
  }

  function focusChapter() {
    setLocked(false)
    if (stage === 0 && !locked) return
    window.scrollTo(0, 0)
    main.current?.querySelector<HTMLElement>('[data-chapter-title]')?.focus({ preventScroll: true })
  }

  return <MotionConfig reducedMotion="user">
    <Sky stage={stage}/>
    {burst && <CelebrationParticles key="burst" burst/>}
    <div aria-hidden="true" className="pointer-events-none fixed inset-3 z-30 rounded-[18px] border border-[#c699ff]/20 shadow-[0_0_0_100vmax_var(--color-night)] sm:inset-6 sm:rounded-[24px]">
      {['top-0 left-0 rounded-tl-[18px] border-t border-l sm:rounded-tl-[24px]', 'top-0 right-0 rounded-tr-[18px] border-t border-r sm:rounded-tr-[24px]', 'bottom-0 left-0 rounded-bl-[18px] border-b border-l sm:rounded-bl-[24px]', 'bottom-0 right-0 rounded-br-[18px] border-b border-r sm:rounded-br-[24px]'].map(corner => <span key={corner} className={`absolute size-7 border-[#d5b0ff]/65 ${corner}`}/>)}
    </div>
    <div className="relative mx-auto flex min-h-svh w-full flex-col px-6 py-6 sm:px-12 sm:py-[38px]">
      <header className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-lilac/40 bg-lilac/10 text-lavender shadow-[0_0_18px_#b67eff26] sm:size-10"><Icon name="spark" size={17}/></span>
          <span className="text-sm font-extrabold tracking-[.12em] text-[#eee0ff] uppercase sm:tracking-[.2em]">Para você <span className="hidden sm:inline">· Com carinho</span></span>
        </div>
        <div className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-lilac/25 bg-[#130b21]/82 px-3 text-sm font-bold tracking-[.12em] text-lavender tabular-nums sm:px-4"><span className="size-1.5 rounded-full bg-lilac shadow-[0_0_8px_#b78aff]"/><span className="sr-only">Etapa </span>{String(stage + 1).padStart(2, '0')} <span aria-hidden="true">/</span><span className="sr-only"> de </span> 06</div>
      </header>

      <main ref={main} className="relative grid flex-1 items-center py-10 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.section key={stage} aria-label={chapters[stage]} className="w-full min-w-0 text-center" initial={still ? false : { opacity: stage === 0 && !locked ? 1 : 0, y: stage === 4 ? 60 : 12 }} animate={{ opacity: 1, y: 0 }} onAnimationComplete={focusChapter}
            exit={{ opacity: 0, y: stage === 4 ? -25 : -12, filter: still ? 'none' : `blur(${stage === 4 ? 11 : 5}px)` }} transition={{ duration: still ? 0 : .46, ease }}>
            {stage === 0 && <>
              <Reveal><Ornament/></Reveal>
              <Reveal delay={.08} className="mt-5 sm:mt-7"><Eyebrow>Capítulo 01 <span aria-hidden="true">·</span> A celebração</Eyebrow></Reveal>
              <h1 tabIndex={-1} data-chapter-title className="mt-5 font-celebration text-[clamp(1.85rem,8.3vw,7rem)] leading-[1.02] font-semibold tracking-[-.06em] text-[#fff7ff] sm:mt-6">
                <Reveal inline className="block" delay={.13}>Feliz aniversário,</Reveal>
                <Reveal inline className="block" delay={.25}><em className="mt-1 block pb-[.13em] pr-[.08em] text-[#d6b0ff] drop-shadow-[0_0_30px_#9f57db68] sm:mt-2">minha panelinha!</em></Reveal>
              </h1>
              <Reveal delay={.36}><p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#eee0f9] sm:mt-5 sm:text-lg">Hoje o universo decidiu celebrar você.</p></Reveal>
              <Reveal delay={.46} className="mt-7 sm:mt-9"><Action onClick={() => go(1)}>Continuar</Action></Reveal>
            </>}

            {stage === 1 && <article className={`${glass} relative mx-auto max-w-[720px] rounded-[26px] px-5 py-8 sm:px-12 sm:py-11`}>
              <div className="mx-auto mb-5 grid size-12 place-items-center rounded-full border border-lilac/40 bg-lilac/10 text-lavender"><Icon name="mail" size={23}/></div>
              <Eyebrow>Capítulo 02 · Uma carta</Eyebrow>
              <h1 tabIndex={-1} data-chapter-title className={`${heading} mt-4`}>Antes de qualquer <em className="text-lavender">coisa...</em></h1>
              <div className="mx-auto my-7 max-w-[55ch] space-y-5 text-left text-base leading-[1.8] text-[#eee2f8]">
                <Reveal delay={.13}><p>Eu queria aproveitar esse dia para te lembrar o quanto você é especial. Existem pessoas que chegam na nossa vida e, sem perceber, acabam tornando os nossos dias mais leves, divertidos e especiais. E você é uma dessas pessoas.</p></Reveal>
                <Reveal delay={.35}><p>Hoje é o seu dia, mas eu também quero aproveitar para agradecer por ter você na minha vida. Por cada conversa, cada risada, cada momento e por todas aquelas pequenas coisas que talvez você nem perceba, mas que fazem diferença.</p></Reveal>
              </div>
              <Action onClick={() => go(2)}>Tem mais uma coisa</Action>
            </article>}

            {stage === 2 && <>
              <Eyebrow>Capítulo 03 · Cinco descobertas</Eyebrow>
              <h1 tabIndex={-1} data-chapter-title className={`${heading} mx-auto mt-5 max-w-4xl`}>Pequenas coisas que <em className="text-lavender">fazem você especial</em></h1>
              <p className="mt-5 text-base text-[#eee0f9]">Abra cada cartão para descobrir a mensagem.</p>
              <DetailCards/>
              <div className="mt-8"><Action onClick={() => go(3)}>Continuar</Action></div>
            </>}

            {stage === 3 && <>
              <Eyebrow>Capítulo 04 · De coração</Eyebrow>
              <h1 tabIndex={-1} data-chapter-title className={`${heading} mx-auto mt-5 max-w-4xl`}>Algumas coisas que eu queria <em className="text-lavender">te agradecer...</em></h1>
              <ul className="mx-auto mt-8 grid max-w-5xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
                {thanks.map((value, i) => <li key={value}><Reveal delay={i * .075} className={`${glass} flex min-h-28 items-start gap-3 rounded-2xl p-5`}>
                  <span className="mt-0.5 shrink-0 text-lilac"><Icon name="spark" size={17}/></span><p className="leading-relaxed text-[#eee0f9]"><strong className="text-white">Obrigada</strong> {value}</p>
                </Reveal></li>)}
              </ul>
              <Reveal delay={.28}><p className="mx-auto my-7 max-w-[38ch] font-celebration text-xl leading-snug font-semibold italic text-balance text-lavender sm:text-2xl">Espero que a vida te devolva, em dobro, toda a alegria que você traz pros meus dias, muitas vezes sem nem perceber.</p></Reveal>
              <Action onClick={() => go(4)}>Tenho uma última surpresa</Action>
            </>}

            {stage === 4 && <Contract signed={!!approval} onSign={signature => setApproval({ signature })} next={() => go(5)}/>}

            {stage === 5 && <>
              <CelebrationParticles burst={false}/>
              <div className="relative mx-auto max-w-3xl rounded-[28px] bg-[#10091be8] px-4 py-7 shadow-[0_0_90px_#a74de535] sm:px-10 sm:py-9">
                <Eyebrow>Capítulo 06 · É oficial</Eyebrow>
                <h1 tabIndex={-1} data-chapter-title className={`${heading} mt-5`}>Agora somos casadas!</h1>
                <p className="mx-auto mt-4 max-w-[43ch] leading-relaxed text-[#eee0f9]">Mais um ano de amizade, histórias e momentos incríveis pela frente.</p>
                <Reveal delay={1.8} className="mt-7 border-t border-lilac/25 pt-6">
                  <span className="mx-auto inline-block animate-twinkle text-lilac drop-shadow-[0_0_16px_#b78aff]"><Icon name="heart" size={34}/></span>
                  <h2 className="mt-2 font-celebration text-[clamp(1.5rem,6vw,3.75rem)] leading-[1.08] font-semibold tracking-[-.06em] italic text-lavender">Feliz aniversário,<br/> minha panelinha!</h2>
                  <div className="mx-auto mt-4 max-w-[52ch] space-y-3 leading-relaxed text-[#eee0f9]">
                    <p>Eu te amo muito, espero um dia poder sentir seu cheirinho de coco quando eu estiver dando o meu abraço de 1h e 50 minutos em você.</p>
                    <p>Quero poder fazer parte disso sempre e te dar um motivo novo todo ano pra você amar todos os seus aniversários. Até lá, vou me esforçar pra te fazer feliz sempre que eu puder.</p>
                    <p>Feliz aniversário, eu te amo muito!</p>
                  </div>
                </Reveal>
              </div>
            </>}
          </motion.section>
        </AnimatePresence>
      </main>

      <footer className="mx-auto grid w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-1 sm:gap-3">
        <div className="min-w-0 justify-self-start">
          {stage > 0 && stage < 5 && !approval ? <button type="button" onClick={() => go(stage - 1)} className="flex min-h-11 items-center gap-1.5 rounded-full px-1 text-sm font-bold text-lavender hover:text-white sm:px-2"><Icon name="back" size={17}/>Voltar</button> : <span className="hidden items-center gap-2 text-sm font-bold tracking-[.14em] text-lavender uppercase lg:flex"><Icon name="heart" size={16}/> De mim, para você</span>}
        </div>
        <ol className="flex items-center gap-1.5 sm:gap-2.5" aria-label="Capítulos">
          {chapters.map((chapter, i) => <li key={chapter} aria-current={i === stage ? 'step' : undefined} className={`h-1.5 rounded-full transition-all duration-500 ${i === stage ? 'w-6 bg-[#e2c8ff] shadow-[0_0_12px_#b78aff] sm:w-8' : `w-1.5 ${i < stage ? 'bg-lilac' : 'bg-[#81699e]'}`}`}><span className="sr-only">{chapter}</span></li>)}
        </ol>
        <div className="min-w-0 justify-self-end">
          {stage === 5 ? <button type="button" onClick={() => go(0)} className="min-h-11 rounded-full px-1 text-sm font-bold text-lavender hover:text-white sm:px-2">Recomeçar</button> : <span className="hidden items-center gap-2 text-sm font-bold tracking-[.14em] text-lavender uppercase lg:flex">Um dia só seu <Icon name="spark" size={16}/></span>}
        </div>
      </footer>
    </div>
  </MotionConfig>
}
