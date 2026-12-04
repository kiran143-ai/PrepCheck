import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Award, HeartHandshake, Smile, TrendingUp } from 'lucide-react'
import { useRef } from 'react'
import { STATS } from '../../data/content'
import { Counter } from '../ui/Counter'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'

// Logo navy + logo blues.
const NAVY = '#001850'
const NAVY_2 = '#002878'
const BLUE = '#0058d0'
const SKY = '#0078f8'
const EASE = [0.22, 1, 0.36, 1]

// Per-stat icon and meter fill (0–1), keyed by label.
const META = {
  'Happy Parents': { icon: HeartHandshake, meter: null },
  'Success Rate': { icon: Award, meter: 0.95 },
  'Grade Improvement': { icon: TrendingUp, meter: 0.85 },
  Satisfaction: { icon: Smile, meter: 4.9 / 5 },
}

/** Slow drifting aurora glows (pure gradients, no filters, so it stays cheap). */
function Aurora({ reduce }) {
  const blobs = [
    { c: SKY, cls: 'top-[-30%] left-[-10%] size-[620px]', a: { x: [0, 80, 0], y: [0, 40, 0] }, d: 18 },
    { c: BLUE, cls: 'bottom-[-40%] right-[-12%] size-[680px]', a: { x: [0, -90, 0], y: [0, -30, 0] }, d: 22 },
    { c: '#3d63ff', cls: 'top-[20%] left-[40%] size-[420px]', a: { x: [0, 60, -40, 0], y: [0, -40, 20, 0] }, d: 26 },
  ]
  return blobs.map((b, i) => (
    <motion.div
      key={i}
      className={`absolute rounded-full opacity-50 ${b.cls}`}
      style={{ background: `radial-gradient(circle, ${b.c} 0%, transparent 62%)` }}
      animate={reduce ? undefined : b.a}
      transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
    />
  ))
}

/** Orbit rings with small glowing "planets" circling the heading. */
function Orbits({ reduce }) {
  const rings = [
    { size: 520, dur: 40, dot: 7 },
    { size: 760, dur: 60, dot: 5, rev: true },
    { size: 1000, dur: 80, dot: 6 },
  ]
  return (
    <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2">
      {rings.map((r) => (
        <motion.div
          key={r.size}
          className="absolute top-1/2 left-1/2 rounded-full border border-white/[0.07]"
          style={{ width: r.size, height: r.size, marginLeft: -r.size / 2, marginTop: -r.size / 2 }}
          animate={reduce ? undefined : { rotate: r.rev ? -360 : 360 }}
          transition={{ duration: r.dur, repeat: Infinity, ease: 'linear' }}
        >
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7fb8ff] shadow-[0_0_14px_4px_rgb(0_120_248_/_0.7)]"
            style={{ width: r.dot, height: r.dot }}
          />
        </motion.div>
      ))}
    </div>
  )
}

/** A growth curve that draws itself across the bottom when the section appears. */
function GrowthLine({ reduce, inView }) {
  const d = 'M0 230 C120 225 180 200 260 205 S400 170 480 160 S620 150 700 115 S860 95 940 70 S1100 40 1200 18'
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[55%] w-full">
      <defs>
        <linearGradient id="stats-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={SKY} stopOpacity="0.28" />
          <stop offset="1" stopColor={SKY} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stats-stroke" x1="0" x2="1">
          <stop offset="0" stopColor={SKY} stopOpacity="0" />
          <stop offset="0.4" stopColor={SKY} stopOpacity="0.7" />
          <stop offset="1" stopColor="#9cc8ff" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${d} V260 H0 Z`}
        fill="url(#stats-area)"
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ duration: 1.6, delay: 0.8 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#stats-stroke)"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={inView ? { pathLength: 1 } : undefined}
        transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
      />
    </svg>
  )
}

/** Tiny twinkling stars scattered over the panel. */
const STARS = Array.from({ length: 26 }, (_, i) => ({
  l: (i * 37.7) % 100,
  t: (i * 23.3 + 7) % 100,
  s: i % 5 === 0 ? 3 : 2,
  d: 2.4 + (i % 7) * 0.5,
  delay: (i % 9) * 0.4,
}))

function Stars({ reduce }) {
  return STARS.map((s, i) => (
    <motion.span
      key={i}
      className="absolute rounded-full bg-white"
      style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s }}
      initial={{ opacity: 0.25 }}
      animate={reduce ? undefined : { opacity: [0.15, 0.9, 0.15], scale: [1, 1.4, 1] }}
      transition={{ duration: s.d, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  ))
}

function StatCard({ s, inView, reduce, index }) {
  const m = META[s.label] ?? {}
  const Icon = m.icon ?? Award
  return (
    <div className="group relative h-full overflow-hidden rounded-[22px] bg-white/[0.06] p-5 ring-1 ring-white/12 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.1] hover:ring-[#5aa2ff]/50 hover:shadow-[0_24px_50px_-20px_rgb(0_120_248_/_0.6)] max-sm:rounded-[18px] max-sm:p-4">
      {/* glow that follows hover */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-[radial-gradient(circle,rgb(0_120_248_/_0.45),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-center justify-between">
        <span className="grid size-9 place-items-center rounded-xl sm:size-11 sm:rounded-2xl bg-[linear-gradient(135deg,#0078f8,#0050c8)] text-white shadow-[0_10px_24px_-8px_rgb(0_120_248_/_0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="text-[11px] font-semibold tracking-[0.14em] text-white/35">0{index + 1}</span>
      </div>
      <p className="relative mt-3 min-h-[2lh] text-[10.5px] leading-[14px] font-semibold tracking-[0.08em] sm:mt-4 sm:min-h-0 sm:text-[12px] text-[#a9c8ff] uppercase">{s.label}</p>
      <p className="relative mt-1 text-[28px] leading-none font-extrabold tracking-[-0.03em] text-white sm:text-[40px]">
        <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} duration={2} />
      </p>
      {/* meter */}
      <div aria-hidden="true" className="relative mt-4 h-1.5 sm:mt-5 overflow-hidden rounded-full bg-white/10">
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#0058d0,#4aa3ff,#b9dcff)]"
          initial={{ width: reduce ? `${(m.meter ?? 1) * 100}%` : '0%' }}
          animate={inView ? { width: `${(m.meter ?? 1) * 100}%` } : undefined}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 + index * 0.12 }}
        />
        {!reduce && (
          <motion.span
            className="absolute inset-y-0 w-10 bg-[linear-gradient(90deg,transparent,rgb(255_255_255_/_0.7),transparent)]"
            animate={inView ? { left: ['-15%', '110%'] } : undefined}
            transition={{ duration: 2.2, delay: 2.2 + index * 0.3, repeat: Infinity, repeatDelay: 3 }}
          />
        )}
      </div>
    </div>
  )
}

export function StatsSection() {
  const reduce = useReducedMotion()
  const panel = useRef(null)
  const inView = useInView(panel, { once: true, amount: 0.3 })

  // Soft spotlight that follows the pointer across the panel.
  const onMove = (e) => {
    const r = panel.current.getBoundingClientRect()
    panel.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    panel.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section aria-labelledby="stats-title" className="container-site pt-16 sm:pt-20 lg:pt-24">
      <Reveal>
        <div
          ref={panel}
          onPointerMove={reduce ? undefined : onMove}
          className="group/panel relative isolate overflow-hidden rounded-[32px] px-3.5 pt-12 pb-12 shadow-[0_40px_80px_-40px_rgb(0_24_80_/_0.8)] sm:px-10 sm:pt-16 sm:pb-14 lg:pb-16"
          style={{ background: `radial-gradient(120% 90% at 50% 0%, ${NAVY_2} 0%, ${NAVY} 55%, #000c33 100%)` }}
        >
          {/* animated backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <Aurora reduce={reduce} />
            <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(255_255_255_/_0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.06)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_50%_40%,black_20%,transparent_75%)]" />
            <Orbits reduce={reduce} />
            <Stars reduce={reduce} />
            <GrowthLine reduce={reduce} inView={inView} />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(0_120_248_/_0.18),transparent_70%)]" />
          </div>

          <div className="text-center">
            <motion.span
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-[#a9c8ff] uppercase ring-1 ring-white/15 backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="relative flex size-2" aria-hidden="true">
                {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4aa3ff] opacity-75" />}
                <span className="relative inline-flex size-2 rounded-full bg-[#4aa3ff]" />
              </span>
              Results that speak
            </motion.span>
            <h2 id="stats-title" className="heading-lg mx-auto mt-5 max-w-[700px] text-[clamp(1.75rem,3.8vw,2.6rem)] leading-[1.18] text-white">
              Remarkable Transformations in Every Child’s{' '}
              <span className="bg-[linear-gradient(90deg,#6fb4ff,#b9dcff,#6fb4ff)] bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-[shine_6s_linear_infinite]">
                Academic Journey
              </span>
            </h2>
          </div>

          <RevealGroup as="ul" className="relative mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-4" stagger={0.1}>
            {STATS.map((s, i) => (
              <RevealItem as="li" key={s.label}>
                <StatCard s={s} inView={inView} reduce={reduce} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Reveal>
    </section>
  )
}
