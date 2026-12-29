import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChartColumn, GraduationCap, Target, Trophy, TrendingUp } from 'lucide-react'
import { SAT_PROGRAM } from '../../data/courses'
import { img } from '../../data/images'
import { useDemo } from '../DemoContext'
import { Counter } from '../ui/Counter'
import { Reveal } from '../ui/Reveal'

const ICONS = { Target, ChartColumn, GraduationCap }
const EASE = [0.22, 1, 0.36, 1]

/** Featured, most prominent course block on the Courses page. */
export function SatFeature() {
  const { openDemo } = useDemo()
  const reduce = useReducedMotion()
  const p = SAT_PROGRAM
  const explore = () => openDemo({ subject: p.formSubject })

  return (
    <section id="sat-prep" aria-labelledby="sat-prep-title" className="container-site scroll-mt-24">
      <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#2437d6_0%,#384fe9_42%,#6d5ef0_78%,#a78bfa_100%)] text-white shadow-[0_40px_80px_-40px_rgb(56_79_233_/_0.7)]">
        {/* decoration */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full">
          {[110, 200, 290, 380, 470].map((r) => (
            <circle key={r} cx="78%" cy="62%" r={r} fill="none" stroke="rgb(255 255 255 / 0.09)" />
          ))}
        </svg>
        <div aria-hidden="true" className="absolute -bottom-24 -left-20 -z-10 size-72 rounded-full bg-white/10 blur-3xl" />

        <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* copy */}
          <div className="px-6 pt-10 pb-2 sm:px-10 sm:pt-12 lg:pb-12 lg:pl-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 py-1 pr-3 pl-1.5 text-[12.5px] font-bold text-brand shadow-sm">
              <span className="grid size-5 place-items-center rounded-full bg-[#f5b82e] text-white">
                <Trophy className="size-3" aria-hidden="true" />
              </span>
              {p.badge}
            </span>
            <h2 id="sat-prep-title" className="heading-xl mt-5 text-[clamp(2.5rem,6vw,4rem)]">
              {p.title}
            </h2>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[26px] text-white/85 sm:text-[17px]">{p.text}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {p.features.map((f, i) => {
                const Icon = ICONS[f.icon]
                return (
                  <motion.li
                    key={f.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.25 + i * 0.1 }}
                    className="flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3 ring-1 ring-white/20 backdrop-blur-sm transition-colors duration-300 hover:bg-white/18"
                  >
                    <Icon className="size-6 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span className="text-[14px] leading-[18px] font-semibold">{f.label}</span>
                  </motion.li>
                )
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={explore}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-bold text-brand shadow-[0_14px_30px_-12px_rgb(0_0_0_/_0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50"
              >
                Explore SAT Test Prep
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <p className="text-[13.5px] text-white/75">Free diagnostic test included</p>
            </div>
          </div>

          {/* visual */}
          <div className="relative mx-auto w-full max-w-[420px] px-6 sm:px-10 lg:mr-6 lg:px-0">
            <svg aria-hidden="true" viewBox="0 0 40 30" className="absolute top-4 left-4 h-9 w-11 lg:-left-4">
              <g stroke="#f5b82e" strokeWidth="2.8" strokeLinecap="round">
                <path d="M6 22 12 8" /><path d="M20 22V4" /><path d="M33 22 28 9" />
              </g>
            </svg>
            <motion.div
              className="relative mx-auto mt-6 w-[82%] overflow-hidden rounded-t-[160px] bg-white/15 ring-1 ring-white/25"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            >
              <img
                src={img['student-girl-backpack']}
                alt="Smiling high-school student preparing for the SAT on her laptop"
                width={340}
                height={365}
                loading="lazy"
                decoding="async"
                className="aspect-[340/380] w-full object-cover object-[50%_30%]"
              />
            </motion.div>

            {/* floating score card */}
            <motion.div
              className="absolute bottom-8 left-0 w-[190px] sm:left-2 lg:-left-10"
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.5 }}
            >
            <motion.div
              className="rounded-2xl bg-white p-4 text-ink shadow-[0_24px_48px_-18px_rgb(10_18_80_/_0.55)]"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-[11.5px] font-semibold tracking-[0.06em] text-subtle uppercase">Avg. score gain</p>
              <p className="mt-1 flex items-center gap-2 text-[30px] leading-none font-extrabold tracking-[-0.03em] text-ink">
                <Counter value={210} prefix="+" />
                <span className="grid size-6 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <TrendingUp className="size-3.5" aria-hidden="true" />
                </span>
              </p>
              <div className="mt-3 space-y-1.5" aria-hidden="true">
                {[
                  ['Math', 92],
                  ['Reading & Writing', 84],
                ].map(([l, v], i) => (
                  <div key={l}>
                    <div className="flex justify-between text-[11px] text-muted">
                      <span>{l}</span>
                      <span className="font-semibold text-ink">{v}%</span>
                    </div>
                    <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-panel">
                      <motion.div
                        className={`h-full rounded-full ${i ? 'bg-[#6d5ef0]' : 'bg-brand'}`}
                        initial={{ width: reduce ? `${v}%` : 0 }}
                        whileInView={{ width: `${v}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: 'easeOut', delay: 0.8 + i * 0.15 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            </motion.div>

            {/* SAT chip */}
            <motion.span
              aria-hidden="true"
              className="absolute top-16 right-4 rotate-6 rounded-xl bg-[#f5b82e] px-3 py-1.5 text-[18px] font-extrabold tracking-[-0.02em] text-[#1e2a78] shadow-lg sm:right-8 lg:right-0"
              animate={reduce ? undefined : { rotate: [6, 2, 6], y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              SAT
            </motion.span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
