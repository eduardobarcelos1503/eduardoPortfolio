import { Children, useEffect, useRef, useState } from 'react'
import greninjaImage from '../../assets/pokemons/greninja.png'

function Shuriken({ rotation = 0 }) {
  return <svg aria-hidden="true" viewBox="0 0 300 300" className="h-full w-full overflow-visible">
    <defs>
      <linearGradient id="water" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b9f7ff" /><stop offset=".36" stopColor="#419be9" /><stop offset=".65" stopColor="#0e48b1" /><stop offset="1" stopColor="#85eaff" /></linearGradient>
    </defs>
    <g transform={`rotate(${rotation} 150 150)`}>
      <path d="M150 139C117 104 111 55 143 9c-2 66 30 95 42 107 35-33 84-39 130-7-66-2-95 30-107 42 33 35 39 84 7 130 2-66-30-95-42-107-35 33-84 39-130 7 66 2 95-30 107-42Z" transform="translate(-12 9)" fill="url(#water)" stroke="#9cdefa" strokeWidth="1" />
      <path d="M131 131c-17-29-23-61-6-97m42 102c29-17 61-23 97-6m-103 37c17 29 23 61 6 97m-42-102c-29 17-61 23-97 6" fill="none" stroke="#b2ecff" strokeWidth="2" opacity=".65" />
      <circle cx="145" cy="148" r="14" fill="#d0f8ff" stroke="#277dcd" strokeWidth="7" />
    </g>
  </svg>
}

/**
 * Envolve uma lista de cards: quando a seção entra na tela, um shuriken de água
 * atravessa da esquerda para a direita revelando os cards em sequência (uma vez).
 */
export default function WaterShurikenCards({ children, className = '', itemClassName = '', duration = 3600 }) {
  const items = Children.toArray(children)
  const ref = useRef(null)
  const itemRefs = useRef([])
  // Obs.: não respeita 'prefers-reduced-motion' de propósito (Windows com "Efeitos de animação" desligado bloqueava a animação)
  const reduced = false
  const [started, setStarted] = useState(false)
  const [progress, setProgress] = useState(reduced ? 1 : 0)

  useEffect(() => {
    if (reduced || started || !ref.current || items.length === 0) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStarted(true); observer.disconnect() }
    }, { threshold: 0, rootMargin: '0px 0px -35% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [reduced, started, items.length])

  useEffect(() => {
    if (!started) return
    let frame
    let start
    const tick = (now) => {
      if (start === undefined) start = now
      const p = Math.min((now - start) / duration, 1)
      setProgress(p)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started, duration])

  const clamp = (v) => Math.max(0, Math.min(1, v))
  const n = Math.max(items.length, 1)
  // Fases: 0–0.25 Greninja entra e arremessa | 0.25–0.95 shuriken voa puxando os cards | 0.85–1 Greninja sai
  const RELEASE = 0.25
  const flight = clamp((progress - RELEASE) / 0.7)
  const position = -5 + flight * 115 // % da largura
  const showShuriken = started && progress >= RELEASE && progress < 1
  const enter = clamp(progress / 0.12)
  const windUp = clamp((progress - 0.12) / 0.1) // puxa o braço para trás
  const thrown = clamp((progress - RELEASE) / 0.05) // movimento de arremesso
  const leave = clamp((progress - 0.85) / 0.15)
  const greninjaRotate = -12 * windUp * (1 - thrown) + 14 * thrown * (1 - leave)
  const showGreninja = started && progress < 1
  const width = ref.current?.offsetWidth ?? 1000

  return <div ref={ref} className="relative">
    <div className={className}>
      {items.map((child, index) => {
        // Centro final do card (em %), medido na posição real (funciona em grade ou carrossel)
        const el = itemRefs.current[index]
        const center = el ? (el.offsetLeft + el.offsetWidth / 2) / width * 100 : (index + 0.5) / n * 100
        // O card fica "preso" logo atrás da shuriken até ela passar do seu lugar
        const lag = 12
        const gap = Math.min(0, position - lag - center) // % (negativo = ainda sendo puxado)
        const offsetPx = started ? (gap / 100) * width : -width
        const caught = clamp((position - lag + 30) / 30) // começa a aparecer quando a shuriken se aproxima
        const opacity = started ? clamp((position - lag - (center - 60)) / 25) : 0
        const pulling = gap < 0 ? 1 : 0
        return <div key={child.key ?? index} ref={(node) => { itemRefs.current[index] = node }} className={itemClassName} style={{
          opacity: progress >= 1 ? 1 : opacity * caught,
          visibility: opacity > 0 || progress >= 1 ? 'visible' : 'hidden',
          transform: progress >= 1 ? undefined : `translateX(${offsetPx}px) rotate(${pulling * -4}deg) scale(${0.9 + 0.1 * (1 - pulling)})`,
          transition: 'rotate .2s, scale .25s',
        }}>{child}</div>
      })}
    </div>
    {showGreninja && <img src={greninjaImage} alt="" aria-hidden="true" className="pointer-events-none absolute top-1/2 z-20 h-32 w-auto sm:h-44 md:h-56 drop-shadow-[0_12px_16px_#0008]" style={{
      left: 0,
      opacity: enter * (1 - leave),
      transform: `translate(${-150 + enter * 95 - leave * 95}%, -50%) rotate(${greninjaRotate}deg)`,
      transformOrigin: 'bottom center',
    }} />}
    {started && progress > 0.12 && progress < RELEASE && <div className="pointer-events-none absolute top-1/2 z-10 h-20 w-20 sm:h-24 sm:w-24" style={{ left: 0, transform: `translate(-10%, -90%) rotate(${progress * 3000}deg)`, opacity: windUp }}><Shuriken rotation={0} /></div>}
    {showShuriken && <div className="pointer-events-none absolute top-1/2 z-10 h-40 w-40 drop-shadow-[0_16px_18px_#2276aa55] sm:h-56 sm:w-56 md:h-72 md:w-72" style={{ left: `${position}%`, transform: `translate(-50%, -50%) translateY(${Math.sin(flight * Math.PI * 4) * 25}px) scale(${0.5 + 0.5 * clamp(flight / 0.1)})` }}>
      <div className="absolute right-1/2 top-1/2 h-12 w-80 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent to-[#62cfff]/60 blur-lg" />
      <Shuriken rotation={progress * 2400} />
    </div>}
  </div>
}
