import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Trophy } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { STUDENTS, STUDENTS_ARE_SAMPLES } from '../../data/students'
import { Reveal } from '../ui/Reveal'

const EASE = [0.45, 0, 0.2, 1] // slow, gentle in-out
const SLIDE_S = 1.1
const AUTO_MS = 4200
const RESUME_MS = 5000

const TONES = {
  violet: 'from-[#e9e4ff] to-[#d9d2ff]',
  blue: 'from-[#dbe6ff] to-[#b9ceff]',
  pink: 'from-[#ffe6ee] to-[#ffd3e0]',
  sky: 'from-[#dff3ff] to-[#c3e6ff]',
  amber: 'from-[#fff3d9] to-[#ffe4ad]',
}

const visibleFor = (w) => (w >= 1024 ? 3 : w >= 640 ? 2 : 1)

/** Monogram crest used when no university logo is supplied. */
function Crest({ initials, color }) {
  const size = initials.length > 3 ? 8.5 : initials.length > 2 ? 10 : 12
  return (
    <svg viewBox="0 0 40 46" className="h-11 w-10 shrink-0 drop-shadow-sm" aria-hidden="true">
      <path d="M20 2 37 8v14c0 11-7 18.5-17 22C10 40.5 3 33 3 22V8z" fill={color} />
      <path d="M20 5.5 34 10.5v11.5c0 9-5.6 15.3-14 18.5C11.6 37.3 6 31 6 22V10.5z" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
      <text x="20" y="25.5" textAnchor="middle" fontSize={size} fontWeight="800" fill="#fff" fontFamily="inherit" letterSpacing="-0.3">
        {initials}
      </text>
    </svg>
  )
}

function StudentCard({ s, active, compact }) {
  return (
    <motion.article
      className={`relative h-full overflow-hidden rounded-[26px] bg-white p-2.5 transition-shadow duration-700 ${
        active
          ? 'shadow-[0_22px_40px_-24px_rgb(30_45_140_/_0.5)] ring-2 ring-brand/55'
          : 'shadow-[0_14px_28px_-20px_rgb(30_45_140_/_0.35)] ring-1 ring-[#e3e8fb]'
      }`}
      animate={{ scale: compact || active ? 1 : 0.9, opacity: compact || active ? 1 : 0.82 }}
      transition={{ duration: SLIDE_S, ease: EASE }}
    >
      <div className={`relative aspect-[5/4] overflow-hidden rounded-[20px] bg-gradient-to-br ${TONES[s.tone] ?? TONES.blue}`}>
        <div aria-hidden="true" className="absolute -bottom-1/3 left-1/2 size-[90%] -translate-x-1/2 rounded-full bg-white/35" />
        <img
          src={s.photo}
          alt={`Portrait of ${s.name}`}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="relative size-full object-cover object-top select-none"
        />
        {s.badge && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#ffd54a] px-3 py-1.5 text-[12.5px] font-bold text-ink shadow-[0_8px_18px_-8px_rgb(180_120_0_/_0.7)]">
            <Star className="size-3.5 fill-current text-[#e08a00]" aria-hidden="true" />
            {s.badge}
          </span>
        )}
      </div>
      <div className="px-3 pt-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.02em] text-navy">{s.name}</h3>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-right text-[12.5px] leading-[16px] font-bold text-brand-700 ring-1 ring-brand/10">
            {s.score}
          </span>
        </div>
        <div className="my-3.5 h-px bg-line" />
        <div className="flex items-center gap-3">
          {s.logo ? (
            <img src={s.logo} alt="" className="h-11 w-11 shrink-0 object-contain" loading="lazy" />
          ) : (
            <Crest {...s.crest} />
          )}
          <p className="min-w-0 leading-tight">
            <span className="block text-[12.5px] text-subtle">Admitted to</span>
            <span className="block truncate text-[16px] font-bold" style={{ color: s.crest?.color ?? 'var(--color-navy)' }}>
              {s.university}
            </span>
          </p>
        </div>
      </div>
    </motion.article>
  )
}

function ArrowButton({ dir, onClick, className }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous student' : 'Next student'}
      className={`absolute top-[38%] z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-[0_12px_30px_-12px_rgb(30_45_140_/_0.5)] ring-1 ring-[#e3e8fb] transition-all duration-300 hover:scale-105 hover:bg-brand hover:text-white sm:grid ${className}`}
    >
      <Icon className="size-5" strokeWidth={2.4} aria-hidden="true" />
    </button>
  )
}

/**
 * Infinite, data-driven carousel. The list is rendered three times; the visible window
 * always sits on the middle copy and is silently re-centred after each slide, so it
 * loops forever without visible jumps.
 */
function Carousel({ students }) {
  const n = students.length
  const reduce = useReducedMotion()
  const viewport = useRef(null)
  const inView = useInView(viewport, { amount: 0.35 })
  const x = useMotionValue(0)

  const [width, setWidth] = useState(0)
  const [visible, setVisible] = useState(3)
  const [pos, setPos] = useState(n) // index into the tripled list
  const posRef = useRef(n)
  const anim = useRef(null)
  const hover = useRef(false)
  const idleUntil = useRef(0)

  const cardW = width / visible
  const lead = visible === 3 ? 1 : 0 // active card sits in the middle on desktop
  const targetX = useCallback((p) => -(p - lead) * cardW, [cardW, lead])

  // measure
  useEffect(() => {
    const el = viewport.current
    const measure = () => {
      setWidth(el.clientWidth)
      setVisible(visibleFor(window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // keep the track aligned after resizes
  useEffect(() => {
    if (cardW) x.set(targetX(posRef.current))
  }, [cardW, targetX, x])

  const goTo = useCallback(
    (p) => {
      anim.current?.stop()
      posRef.current = p
      setPos(p)
      anim.current = animate(x, targetX(p), {
        duration: reduce ? 0 : SLIDE_S,
        ease: EASE,
        onComplete: () => {
          // re-centre on the middle copy (visually identical position)
          let q = posRef.current
          if (q < n) q += n
          else if (q >= 2 * n) q -= n
          if (q !== posRef.current) {
            posRef.current = q
            setPos(q)
            x.set(targetX(q))
          }
        },
      })
    },
    [n, reduce, targetX, x],
  )

  const touch = () => {
    idleUntil.current = Date.now() + RESUME_MS
  }
  const next = () => { touch(); goTo(posRef.current + 1) }
  const prev = () => { touch(); goTo(posRef.current - 1) }
  const toDot = (d) => {
    touch()
    const here = posRef.current
    const options = [d, d + n, d + 2 * n]
    goTo(options.reduce((a, b) => (Math.abs(b - here) < Math.abs(a - here) ? b : a)))
  }

  // gentle autoplay: pauses on hover, focus, after interaction, off-screen and in hidden tabs
  useEffect(() => {
    if (reduce || !inView || n < 2) return
    const id = setInterval(() => {
      if (hover.current || document.hidden || Date.now() < idleUntil.current) return
      goTo(posRef.current + 1)
    }, AUTO_MS)
    return () => clearInterval(id)
  }, [reduce, inView, n, goTo])

  const onDragEnd = (_, info) => {
    touch()
    const moved = x.get() - targetX(posRef.current) + info.velocity.x * 0.08
    const steps = Math.max(-visible, Math.min(visible, Math.round(-moved / cardW)))
    goTo(posRef.current + steps)
  }

  const onEnter = () => {
    hover.current = true
  }
  const onLeave = () => {
    hover.current = false
  }

  const items = [...students, ...students, ...students]
  const activeDot = ((pos % n) + n) % n

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Student achievements"
      className="relative"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocusCapture={touch}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
    >
      <div ref={viewport} className="-my-14 overflow-hidden py-14">
        <motion.ul
          className="flex cursor-grab touch-pan-y active:cursor-grabbing"
          style={{ x }}
          drag={n > 1 ? 'x' : false}
          dragMomentum={false}
          onDragStart={() => {
            anim.current?.stop()
            touch()
          }}
          onDragEnd={onDragEnd}
        >
          {items.map((s, i) => {
            const copy = Math.floor(i / n)
            return (
              <li
                key={`${copy}-${s.name}`}
                className="shrink-0 px-2.5 sm:px-3"
                style={{ width: cardW || `${100 / visible}%` }}
                aria-hidden={copy !== 1 || undefined}
                aria-roledescription={copy === 1 ? 'slide' : undefined}
                aria-label={copy === 1 ? `${(i % n) + 1} of ${n}` : undefined}
              >
                <StudentCard s={s} active={i === pos} compact={visible < 3} />
              </li>
            )
          })}
        </motion.ul>
      </div>

      {/* arrows */}
      <ArrowButton dir="prev" onClick={prev} className="left-0 lg:-left-6 xl:-left-14" />
      <ArrowButton dir="next" onClick={next} className="right-0 lg:-right-6 xl:-right-14" />

      {/* dots (+ arrows on mobile) */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" onClick={prev} aria-label="Previous student" className="grid size-10 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-line sm:hidden">
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {students.map((s, d) => (
            <button
              key={s.name}
              type="button"
              onClick={() => toDot(d)}
              aria-label={`Show ${s.name}`}
              aria-current={d === activeDot}
              className="group grid h-6 place-items-center px-0.5"
            >
              <span className={`block h-2.5 rounded-full transition-all duration-500 ${d === activeDot ? 'w-7 bg-brand' : 'w-2.5 bg-brand/20 group-hover:bg-brand/45'}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={next} aria-label="Next student" className="grid size-10 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-line sm:hidden">
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

/** "The Names Behind the Numbers": student achievements carousel. */
export function StudentSuccessSection() {
  const reduce = useReducedMotion()
  // Never publish placeholder achievements: sample data renders in local development only.
  if (STUDENTS_ARE_SAMPLES && import.meta.env.PROD) return null
  if (!STUDENTS.length) return null

  return (
    <section aria-labelledby="success-title" className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f3f5ff_40%,#f6f4ff_75%,#ffffff_100%)]" />
        <div className="absolute -top-32 -left-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(124_140_255_/_0.2),transparent_68%)]" />
        <div className="absolute -right-40 bottom-0 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(56_79_233_/_0.16),transparent_68%)]" />
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[90px] w-full">
          <path d="M0 80C200 30 360 110 560 90S940 20 1140 50 1380 100 1440 70V120H0Z" fill="#e7ebff" opacity="0.7" />
          <path d="M0 105C260 70 520 120 780 105S1220 70 1440 95V120H0Z" fill="#fff" />
        </svg>
      </div>

      <div className="container-site relative">
        <div className="text-center">
          <Reveal className="mx-auto flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[13.5px] font-bold text-brand shadow-[0_8px_24px_-12px_rgb(30_45_140_/_0.4)] ring-1 ring-brand/10">
            <Trophy className="size-4 text-[#f5a300]" aria-hidden="true" />
            Student Success
          </Reveal>
          <Reveal as="h2" id="success-title" delay={0.05} className="heading-lg relative mt-5 inline-block text-[clamp(1.9rem,4.4vw,3rem)] text-navy">
            The Names Behind the{' '}
            <span className="relative inline-block text-brand">
              Numbers
              <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full">
                <motion.path
                  d="M3 11C60 4 130 3 197 7"
                  fill="none"
                  stroke="var(--color-sun)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4, ease: 'easeInOut' }}
                />
              </svg>
            </span>
            <svg viewBox="0 0 40 34" aria-hidden="true" className="absolute -top-4 -right-9 hidden h-8 w-10 sm:block">
              <g stroke="var(--color-sun)" strokeWidth="3.4" strokeLinecap="round">
                <path d="M6 30l6-12" /><path d="M18 26l10-14" /><path d="M24 32l14-6" />
              </g>
            </svg>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mx-auto mt-5 max-w-[680px] text-[15px] leading-6 text-muted sm:text-[16.5px] sm:leading-[27px]">
            Real PrepCheck students. Real achievements. From top test scores to prestigious university admits, see how our
            students turn their goals into reality.
          </Reveal>
          {STUDENTS_ARE_SAMPLES && (
            <p className="mx-auto mt-3 inline-flex rounded-full bg-amber-100 px-3 py-1 text-[12px] font-semibold text-amber-800 ring-1 ring-amber-300">
              Sample profiles for design review. Replace with real results before launch.
            </p>
          )}
        </div>

        <Reveal delay={0.15} className="mx-auto mt-10 max-w-[1000px] sm:mt-12">
          <Carousel students={STUDENTS} />
        </Reveal>
      </div>
    </section>
  )
}
