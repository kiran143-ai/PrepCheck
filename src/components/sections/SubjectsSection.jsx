import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  CodeXml,
  Cpu,
  FlaskConical,
  Globe,
  Languages,
  MessagesSquare,
  MonitorSmartphone,
  Music,
  PenLine,
  SquareRadical,
  Target,
  Trophy,
  Video,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SUBJECTS } from '../../data/content'
import { useDemo } from '../DemoContext'
import { Reveal } from '../ui/Reveal'

const ICONS = { Award, BookOpen, ClipboardCheck, CodeXml, Cpu, FlaskConical, Globe, Languages, MessagesSquare, MonitorSmartphone, Music, PenLine, SquareRadical, Target, Trophy, Video }

// Sticky offset of the first card (below the 70px navbar) and how far each later card
// sits below the previous one, so earlier cards peek out on top.
const STICKY_TOP = 84
const peekFor = (w) => (w >= 640 ? 26 : 12)

/**
 * Static (un-stuck) geometry of the stack, measured from the list: document top of the
 * list, distance between consecutive cards, viewport height and peek size.
 */
function useStackLayout(listRef) {
  const [layout, setLayout] = useState(null)
  useEffect(() => {
    const ul = listRef.current
    if (!ul) return
    const measure = () => {
      const items = ul.children
      if (items.length < 2) return
      const top = ul.getBoundingClientRect().top + window.scrollY
      const step = ul.offsetHeight / items.length
      setLayout({ top, step, vh: window.innerHeight, peek: peekFor(window.innerWidth) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(ul)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [listRef])
  return layout
}

/** Scroll range over which card `k` travels from the bottom of the viewport to its sticky spot. */
function arrival(layout, k) {
  if (!layout) return [0, 1]
  const staticTop = layout.top + k * layout.step
  const stickyTop = STICKY_TOP + k * layout.peek
  return [staticTop - layout.vh, staticTop - stickyTop]
}

function StackCard({ s, i, n, scrollY, layout, reduce, onBook }) {
  const last = i === n - 1

  // While the next card slides over, this one recedes: shrinks a little and dims.
  const covered = arrival(layout, last ? i : i + 1)
  const scale = useTransform(scrollY, covered, [1, last ? 1 : 0.94])
  const dim = useTransform(scrollY, covered, [0, last ? 0 : 0.55])

  // The photo settles from a slight zoom as the card itself arrives.
  const imgScale = useTransform(scrollY, arrival(layout, i), [1.22, 1.02])

  return (
    <li
      className="sticky mb-6 sm:mb-10"
      style={{ top: STICKY_TOP + i * (layout?.peek ?? 26) }}
    >
      <motion.article
        aria-labelledby={`subject-${i}`}
        className="relative h-[min(76svh,620px)] min-h-[520px] origin-top overflow-hidden rounded-[28px] bg-navy shadow-[0_-18px_50px_-28px_rgb(0_24_80_/_0.6),0_30px_60px_-30px_rgb(0_24_80_/_0.5)] ring-1 ring-white/20 sm:rounded-[34px]"
        style={reduce ? undefined : { scale }}
      >
        {/* photo + legibility gradients */}
        <motion.img
          src={s.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
          className="absolute inset-0 size-full object-cover"
          style={reduce ? undefined : { scale: imgScale }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_16_56_/_0.78)_0%,rgb(0_16_56_/_0.25)_38%,rgb(0_16_56_/_0.05)_60%,rgb(0_16_56_/_0.55)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[#001850]/15 mix-blend-multiply" />
        {!reduce && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[#000c33]" style={{ opacity: dim }} />}

        {/* top-left: label + heading */}
        <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-8 lg:p-10">
          <div>
            <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-ink uppercase sm:text-[12px]">
              {s.label}
            </span>
            <h3 id={`subject-${i}`} className="heading-xl mt-4 text-[clamp(2.4rem,7vw,5rem)] leading-[0.98] text-white drop-shadow-[0_4px_24px_rgb(0_0_0_/_0.35)]">
              {s.name}
            </h3>
            <p className="mt-3 max-w-[420px] text-[15px] leading-[23px] text-white/85 sm:text-[17px] sm:leading-[26px]">{s.text}</p>
          </div>
          <span className="hidden shrink-0 rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold text-white tabular-nums ring-1 ring-white/25 backdrop-blur sm:inline-flex">
            {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </div>

        {/* bottom-right: course info */}
        <div className="absolute inset-x-3 bottom-3 z-10 rounded-[22px] bg-white/95 p-4 shadow-[0_24px_50px_-20px_rgb(0_0_0_/_0.45)] backdrop-blur sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[min(500px,calc(100%-48px))] sm:p-6 lg:right-8 lg:bottom-8">
          <p className="text-[14px] font-bold text-ink sm:text-[15px]">Course Info</p>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:mt-4 sm:gap-y-4">
            {s.details.map((d, k) => {
              const Icon = ICONS[d.icon] ?? BookOpen
              return (
                <div key={d.label} className={`flex gap-2.5 ${k > 1 ? 'max-sm:hidden' : ''}`}>
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.7} aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[12px] text-subtle sm:text-[13px]">{d.label}</dt>
                    <dd className="mt-0.5 text-[13px] leading-[18px] font-medium text-ink sm:text-[14px] sm:leading-[20px]">{d.value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
          <button
            type="button"
            onClick={onBook}
            className="group mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-[14px] font-semibold text-white shadow-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 sm:mt-5 sm:w-auto"
            aria-label={`Book a free ${s.name} demo`}
          >
            Book a Free Demo
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </motion.article>
    </li>
  )
}

/** Subjects as full-width photo cards that stack over each other on scroll. */
export function SubjectsSection() {
  const { openDemo } = useDemo()
  const reduce = useReducedMotion()
  const list = useRef(null)
  const { scrollY } = useScroll()
  const layout = useStackLayout(list)
  const n = SUBJECTS.length

  return (
    <section id="courses" aria-labelledby="subjects-title" className="container-site pt-24 lg:pt-[137px]">
      <div className="text-center">
        <Reveal as="h2" id="subjects-title" className="heading-lg text-[clamp(1.75rem,3.8vw,2.5rem)] text-ink">
          Get Help with All Your <span className="text-brand">School Subjects</span>
        </Reveal>
        <Reveal as="p" delay={0.08} className="mx-auto mt-3 max-w-[690px] text-[15px] leading-6 text-muted sm:text-[16px]">
          Expert tutors for core subjects, coding and languages — plus SAT and AP test prep.
        </Reveal>
        <Reveal delay={0.14} className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-brand" aria-hidden="true" />
      </div>

      <ul ref={list} className="relative mt-10 sm:mt-12">
        {SUBJECTS.map((s, i) => (
          <StackCard
            key={s.name}
            s={s}
            i={i}
            n={n}
            scrollY={scrollY}
            layout={layout}
            reduce={reduce}
            onBook={() => openDemo({ subject: s.formSubject })}
          />
        ))}
      </ul>

      <Reveal className="mt-4 text-center">
        <Link
          to="/courses"
          className="group inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-brand bg-white px-6 text-[15px] font-semibold text-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50"
        >
          View All Courses
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  )
}
