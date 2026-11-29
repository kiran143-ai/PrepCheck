import { ArrowRight, BookOpen, CodeXml, Cpu, FlaskConical, GraduationCap, Music, Plus, SquareRadical } from 'lucide-react'
import { COURSE_CATEGORIES } from '../../data/courses'
import { useDemo } from '../DemoContext'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const ICONS = { BookOpen, CodeXml, Cpu, FlaskConical, GraduationCap, Music, SquareRadical }

const TONES = {
  blue: { card: 'from-[#eef2ff] to-white', icon: 'bg-white text-brand', ring: 'hover:ring-brand/30' },
  orange: { card: 'from-[#fff4e8] to-white', icon: 'bg-white text-orange-500', ring: 'hover:ring-orange-300' },
  green: { card: 'from-[#eafaf1] to-white', icon: 'bg-white text-emerald-600', ring: 'hover:ring-emerald-300' },
  violet: { card: 'from-[#f4efff] to-white', icon: 'bg-white text-[#7c5cf0]', ring: 'hover:ring-violet-300' },
  sky: { card: 'from-[#eaf4ff] to-white', icon: 'bg-white text-sky-600', ring: 'hover:ring-sky-300' },
  pink: { card: 'from-[#fff0f4] to-white', icon: 'bg-white text-rose-500', ring: 'hover:ring-rose-300' },
  indigo: { card: 'from-[#eef0ff] to-[#f7f5ff]', icon: 'bg-white text-[#4f46e5]', ring: 'hover:ring-indigo-300' },
}

/** Simple, crisp SVG flags (emoji flags don't render on Windows). */
const FLAGS = {
  Hindi: (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-5 w-7 rounded-[3px] shadow-sm">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.8" />
    </svg>
  ),
  Spanish: (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-5 w-7 rounded-[3px] shadow-sm">
      <rect width="30" height="20" fill="#c60b1e" />
      <rect y="5" width="30" height="10" fill="#ffc400" />
    </svg>
  ),
  French: (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-5 w-7 rounded-[3px] shadow-sm">
      <rect width="10" height="20" fill="#002395" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#ed2939" />
    </svg>
  ),
  German: (
    <svg viewBox="0 0 30 20" aria-hidden="true" className="h-5 w-7 rounded-[3px] shadow-sm">
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#dd0000" />
      <rect y="13.33" width="30" height="6.67" fill="#ffce00" />
    </svg>
  ),
}

function CategoryCard({ c, onPick }) {
  const Icon = ICONS[c.icon]
  const t = TONES[c.tone]
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={`${c.title}: ${c.items.join(', ')}. Book a free demo`}
      className={`group flex h-full w-full items-center gap-4 rounded-2xl bg-gradient-to-br p-5 text-left ring-1 ring-line/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-26px_rgb(20_26_60_/_0.45)] ${t.card} ${t.ring}`}
    >
      <span className={`grid size-14 shrink-0 place-items-center rounded-2xl shadow-[0_8px_20px_-12px_rgb(20_26_60_/_0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${t.icon}`}>
        <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-bold text-ink">{c.title}</span>
        <span className="mt-1 block text-[13.5px] leading-[20px] text-muted">{c.text}</span>
      </span>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-line transition-all duration-300 group-hover:bg-brand group-hover:text-white">
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </button>
  )
}

function CreativeCard({ c, onPick }) {
  const Icon = ICONS[c.icon]
  const t = TONES[c.tone]
  return (
    <div className={`group flex flex-col gap-5 rounded-2xl bg-gradient-to-br p-5 ring-1 ring-line/80 transition-all duration-300 hover:shadow-[0_22px_44px_-26px_rgb(20_26_60_/_0.45)] sm:p-6 lg:flex-row lg:items-center ${t.card}`}>
      <button type="button" onClick={onPick} className="flex flex-1 items-center gap-4 text-left" aria-label={`${c.title}: book a free demo`}>
        <span className={`grid size-14 shrink-0 place-items-center rounded-2xl shadow-[0_8px_20px_-12px_rgb(20_26_60_/_0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${t.icon}`}>
          <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[18px] font-bold text-ink">{c.title}</span>
          <span className="mt-1 block max-w-[560px] text-[13.5px] leading-[20px] text-muted">{c.text}</span>
        </span>
      </button>
      <ul className="flex flex-wrap gap-2" aria-label="Languages">
        {c.languages.map((l) => (
          <li key={l}>
            <button
              type="button"
              onClick={onPick}
              className="flex w-[74px] flex-col items-center gap-1.5 rounded-xl bg-white px-2 py-2.5 text-[12.5px] font-semibold text-ink shadow-[0_6px_16px_-12px_rgb(20_26_60_/_0.45)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand/40"
            >
              {FLAGS[l]}
              {l}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={onPick}
            className="flex w-[74px] flex-col items-center gap-1.5 rounded-xl bg-white px-2 py-2.5 text-[12.5px] font-semibold text-brand shadow-[0_6px_16px_-12px_rgb(20_26_60_/_0.45)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand/40"
            aria-label="More languages and creative programs"
          >
            <Plus className="size-5" aria-hidden="true" />
            More
          </button>
        </li>
      </ul>
    </div>
  )
}

/** "All Course Categories" — simple, scannable cards; each opens the booking form pre-filled. */
export function ProgramCategories() {
  const { openDemo } = useDemo()
  const grid = COURSE_CATEGORIES.filter((c) => !c.wide)
  const wide = COURSE_CATEGORIES.filter((c) => c.wide)
  return (
    <section id="catalog" aria-labelledby="categories-title" className="container-site scroll-mt-24 pt-20 lg:pt-24">
      <SectionHeading
        id="categories-title"
        title="All Course Categories"
        subtitle="Discover our complete range of courses designed for every learner’s goal."
      />
      <RevealGroup as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {grid.map((c) => (
          <RevealItem as="li" key={c.id}>
            <CategoryCard c={c} onPick={() => openDemo({ subject: c.formSubject })} />
          </RevealItem>
        ))}
      </RevealGroup>
      {wide.map((c) => (
        <Reveal key={c.id} className="mt-4">
          <CreativeCard c={c} onPick={() => openDemo({ subject: c.formSubject })} />
        </Reveal>
      ))}
    </section>
  )
}
