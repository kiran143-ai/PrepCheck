import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Globe, GraduationCap, Star, TrendingUp, Users, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CURRICULA } from '../../data/courses'
import { img } from '../../data/images'
import { useDemo } from '../DemoContext'
import { BlueSpecularButton } from '../ui/SpecularButton'
import { Counter } from '../ui/Counter'
import { GhostType } from '../ui/GhostType'
import { RisingLines } from '../ui/RisingLines'
import { HeroGallery } from './HeroGallery'

const EASE = [0.22, 1, 0.36, 1]

// Headline, typed by GhostType. "Exceptional Tutors for Your" is typed (indices 0–26),
// the rest appears as a ghost completion; the last word is drawn in brand blue.
const TITLE_LINES = ['Exceptional Tutors', 'for Your Child’s', 'Journey to', 'Excellence']
const ACCENT_FROM = TITLE_LINES.slice(0, -1).join(' ').length + 1

const SLIDES = [
  { src: img['student-girl-reading'], alt: 'Delighted student reading a book', caption: 'Personalised Learning', position: '50% 25%' },
  { src: img['session-1'], alt: 'Student smiling during a live online session with her tutor', caption: 'Live 1-on-1 Sessions', position: '50% 30%' },
  { src: img['student-girl-backpack'], alt: 'Smiling student with a backpack holding her phone', caption: 'Learn from Anywhere', position: '50% 30%' },
  { src: img['campus-study-group'], alt: 'Students reviewing practice papers together on campus', caption: 'Exam-Ready Confidence', position: '68% 40%' },
]

const METRICS = [
  { icon: Users, count: { value: 100, suffix: '+' }, label: 'Happy Students' },
  { icon: Star, count: { value: 5, decimals: 1 }, label: 'Parent Rating', tone: 'text-sun' },
  { icon: Video, text: '1-on-1', label: 'Live Sessions' },
  { icon: Globe, count: { value: CURRICULA.length }, label: 'Curricula Supported' },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
})

/** Hand-drawn yellow swoosh under "Excellence". */
function Swoosh({ reduce }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -bottom-[0.2em] left-[2%] h-[0.28em] w-[96%] overflow-visible">
      <motion.path
        d="M4 16C70 7 160 4 296 10"
        fill="none"
        stroke="var(--color-sun)"
        strokeWidth="9"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
    </svg>
  )
}

/** Soft gradient blobs, dot grid, sparkle and the layered waves behind the hero. */
function Backdrop({ reduce }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 right-[-12%] size-[720px] rounded-full bg-[radial-gradient(circle,rgb(56_79_233_/_0.18),transparent_65%)]" />
      <div className="absolute top-[30%] -left-48 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(124_140_255_/_0.16),transparent_65%)]" />
      <div className="absolute top-[18%] right-[6%] hidden h-[220px] w-[220px] bg-[radial-gradient(rgb(56_79_233_/_0.22)_1.2px,transparent_1.6px)] [background-size:16px_16px] [mask-image:radial-gradient(circle,black,transparent_70%)] lg:block" />

      {/* sparkle rays near the headline */}
      <motion.svg
        viewBox="0 0 40 34"
        className="absolute top-[150px] left-[calc(50%-90px)] hidden h-9 w-11 lg:block"
        animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [1, 0.7, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g stroke="var(--color-sun)" strokeWidth="3.4" strokeLinecap="round">
          <path d="M6 30l6-12" /><path d="M18 26l10-14" /><path d="M24 32l14-6" />
        </g>
      </motion.svg>

      {/* layered waves */}
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[200px] w-full sm:h-[240px]">
        <defs>
          <linearGradient id="hero-wave-a" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#384fe9" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#7c8cff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#384fe9" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hero-wave-b" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9d2ff" />
            <stop offset="1" stopColor="#dfe4ff" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 70C220 150 470 190 730 168C990 146 1210 60 1440 40V260H0Z"
          fill="url(#hero-wave-b)"
          opacity="0.8"
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 120C260 70 560 150 860 190C1100 220 1300 150 1440 110V260H0Z"
          fill="url(#hero-wave-a)"
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M0 196C300 162 560 236 820 226C1080 216 1260 176 1440 188V260H0Z" fill="#fff" />
      </svg>
    </div>
  )
}

function FloatingChip({ className, delay, bob = 7, dur = 5, reduce, children }) {
  return (
    <motion.div
      className={`absolute z-[50] ${className}`}
      initial={{ opacity: 0, scale: 0.7, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20, delay }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -bob, 0] }}
        transition={{ duration: dur, delay: delay + 0.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const { openDemo } = useDemo()
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#eef1fe_0%,#f4f5ff_55%,#f7f8ff_100%)] pt-[70px]">
      <Backdrop reduce={reduce} />
      <RisingLines className="opacity-60" />

      <div className="container-site relative grid items-center gap-10 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.02fr] lg:gap-6 lg:pt-12">
        {/* copy */}
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp(0.15)}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[13px] font-semibold text-ink shadow-[0_6px_20px_-10px_rgb(30_45_140_/_0.35)] ring-1 ring-brand/10 backdrop-blur"
          >
            <GraduationCap className="size-4 text-brand" aria-hidden="true" />
            Live 1-on-1 Online Tutoring
          </motion.p>

          <h1 className="heading-xl mt-5 text-[clamp(2.3rem,5.4vw,3.85rem)] leading-[1.06] text-ink">
            <GhostType
              lines={TITLE_LINES}
              suggestAt={27}
              startDelay={450}
              accentFrom={ACCENT_FROM}
              accentDecoration={<Swoosh reduce={reduce} />}
            />
          </h1>

          <motion.p {...fadeUp(0.55)} className="mx-auto mt-6 max-w-[520px] text-[16px] leading-[26px] text-muted sm:text-[17px] lg:mx-0">
            Connect your child with expert tutors who inspire learning and academic success. Personalized one-on-one
            sessions tailored to your child’s unique learning style and goals.
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <BlueSpecularButton className="h-[50px] w-full px-7 text-[15.5px] sm:w-auto" onClick={() => openDemo()}>
              Book a Free Consultation
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </BlueSpecularButton>
            <Link
              to="/courses"
              className="group inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-brand bg-white/80 px-7 text-[15.5px] font-semibold text-ink backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-brand sm:w-auto"
            >
              Explore Our Programs
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* gallery */}
        <motion.div
          className="relative mx-auto aspect-[1/0.98] w-full max-w-[470px] sm:max-w-[520px] lg:max-w-none"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
        >
          {/* dome backdrop */}
          <div aria-hidden="true" className="absolute inset-x-[3%] top-[6%] bottom-[12%] rounded-t-[999px] rounded-b-[48px] bg-[linear-gradient(180deg,#dfe5ff_0%,#eef1ff_60%,rgb(255_255_255_/_0)_100%)]" />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-[10%] top-[13%] bottom-[12%] rounded-t-[999px] border border-dashed border-brand/25"
            animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <HeroGallery slides={SLIDES} />

          <FloatingChip className="top-[16%] left-0 sm:left-[-2%]" delay={1.1} reduce={reduce}>
            <div className="flex items-center gap-2.5 rounded-2xl bg-white p-2 pr-4 shadow-float">
              <span className="grid size-9 place-items-center rounded-xl bg-[#e7f8ef] text-emerald-600">
                <TrendingUp className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="text-left leading-none">
                <span className="block text-[14px] font-extrabold text-ink">Progress Reports</span>
                <span className="mt-1 block text-[11.5px] font-medium text-ink-700">Regular parent updates</span>
              </span>
            </div>
          </FloatingChip>
          <FloatingChip className="top-[44%] right-0 sm:right-[-2%]" delay={1.3} bob={8} dur={5.6} reduce={reduce}>
            <div className="flex items-center gap-2.5 rounded-2xl bg-white p-2 pr-4 shadow-float">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
                <BadgeCheck className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="text-left leading-none">
                <span className="block text-[14px] font-extrabold text-ink">Top 5%</span>
                <span className="mt-1 block text-[11.5px] font-medium text-ink-700">Verified Tutors</span>
              </span>
            </div>
          </FloatingChip>
          <FloatingChip className="top-[3%] right-[14%]" delay={1.5} bob={5} dur={4.4} reduce={reduce}>
            <span className="grid size-11 place-items-center rounded-full bg-white text-brand shadow-float">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
          </FloatingChip>
        </motion.div>
      </div>

      {/* achievement metrics */}
      <div className="container-site relative z-10 pt-10 pb-12 sm:pb-16 lg:pt-6">
        <motion.dl
          {...fadeUp(0.9)}
          className="mx-auto grid max-w-[940px] grid-cols-2 gap-y-6 rounded-[26px] bg-white/85 px-4 py-6 shadow-[0_24px_60px_-28px_rgb(30_45_140_/_0.45)] ring-1 ring-white backdrop-blur-md sm:px-6 lg:grid-cols-4 lg:py-7"
        >
          {METRICS.map((m, i) => {
            const Icon = m.icon
            return (
              <div
                key={m.label}
                className={`flex items-center justify-center gap-3 px-2 sm:gap-4 ${i > 0 ? 'lg:border-l lg:border-line' : ''} ${i % 2 ? 'border-l border-line lg:border-l' : ''}`}
              >
                <Icon className={`size-8 shrink-0 sm:size-9 ${m.tone ?? 'text-brand'}`} strokeWidth={1.6} aria-hidden="true" />
                <div className="flex flex-col text-left">
                  <dt className="order-2 mt-1.5 text-[12px] leading-[16px] font-medium text-muted sm:text-[13.5px]">{m.label}</dt>
                  <dd className="order-1 text-[22px] leading-none font-extrabold text-ink sm:text-[26px]">
                    {m.count ? <Counter {...m.count} duration={1.8} /> : m.text}
                  </dd>
                </div>
              </div>
            )
          })}
        </motion.dl>
      </div>
    </section>
  )
}
