import { ArrowRight, Atom, ChartColumn, CodeXml, FlaskConical, Leaf, Pi, TrendingUp } from 'lucide-react'
import { AP_PROGRAM } from '../../data/courses'
import { useDemo } from '../DemoContext'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'

const ICONS = { Atom, ChartColumn, CodeXml, FlaskConical, Leaf, Pi, TrendingUp }

/** AP Exam Prep — clearly visible, but visually secondary to the SAT banner. */
export function ApSection() {
  const { openDemo } = useDemo()
  const p = AP_PROGRAM
  return (
    <section id="ap-prep" aria-labelledby="ap-prep-title" className="container-site scroll-mt-24 pt-6">
      <Reveal className="rounded-[28px] bg-[linear-gradient(135deg,#f3f2ff,#eef1ff_55%,#f6f4ff)] p-5 ring-1 ring-[#dcd7ff] sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#8b5cf6,#6d5ef0)] text-[22px] font-extrabold tracking-[-0.03em] text-white shadow-[0_12px_24px_-10px_rgb(109_94_240_/_0.7)]">
              AP
            </span>
            <h2 id="ap-prep-title" className="heading-lg text-[clamp(1.75rem,3.4vw,2.25rem)] whitespace-nowrap text-ink">
              {p.title}
            </h2>
          </div>
          <p className="flex-1 text-[15px] leading-6 text-muted lg:border-l lg:border-[#d8d3fb] lg:pl-8">{p.text}</p>
          <button
            type="button"
            onClick={() => openDemo({ subject: p.formSubject })}
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border-[1.5px] border-[#6d5ef0] bg-white px-5 text-[14.5px] font-semibold text-[#5b4fe0] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f3f2ff] lg:self-auto"
          >
            Explore AP Prep
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>

        <RevealGroup as="ul" className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7" stagger={0.05} aria-label="AP subjects">
          {p.subjects.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <RevealItem as="li" key={s.name}>
                <button
                  type="button"
                  onClick={() => openDemo({ subject: p.formSubject })}
                  aria-label={`${s.name}: book an AP prep demo`}
                  className="group flex h-full w-full items-center gap-2.5 rounded-xl bg-white px-3 py-3 text-left shadow-[0_6px_16px_-12px_rgb(20_26_60_/_0.4)] ring-1 ring-[#e4e0ff] transition-all duration-300 hover:-translate-y-1 hover:ring-[#6d5ef0]/50 hover:shadow-[0_14px_28px_-16px_rgb(109_94_240_/_0.55)]"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f1efff] text-[#6d5ef0] transition-colors duration-300 group-hover:bg-[#6d5ef0] group-hover:text-white">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] leading-[16px] font-semibold text-ink">{s.name}</span>
                </button>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Reveal>
    </section>
  )
}
