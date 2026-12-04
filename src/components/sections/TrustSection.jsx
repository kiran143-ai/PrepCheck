import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, GraduationCap, LockKeyhole, MonitorPlay, ShieldCheck, Users } from 'lucide-react'
import { TRUST_REASONS } from '../../data/content'
import { img } from '../../data/images'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'

// Per-card icon and visual, keyed by the reason's `icon` in TRUST_REASONS.
const VISUALS = {
  BadgeCheck: { icon: BadgeCheck, src: img['tutor-1'], position: '50% 20%' },
  UserSearch: { icon: Users, src: img['tutor-3'], position: '50% 20%' },
  SlidersHorizontal: { icon: MonitorPlay, src: img['session-1'], position: '40% 30%' },
  ShieldCheck: { icon: ShieldCheck, shield: true },
}

/** Glowing shield-and-lock graphic for the privacy card. */
function ShieldVisual({ reduce }) {
  return (
    <div className="absolute inset-y-0 right-0 w-[48%] overflow-hidden rounded-r-[22px] bg-[radial-gradient(circle_at_60%_50%,#3d63ff_0%,#1c34b8_45%,#0d1a6b_100%)] [mask-image:linear-gradient(to_left,black_62%,transparent)]">
      {/* circuit-style grid */}
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(255_255_255_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.12)_1px,transparent_1px)] [background-size:18px_18px]" />
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute top-1/2 left-[60%] size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40"
          animate={reduce ? undefined : { scale: [0.6, 1.9], opacity: [0.7, 0] }}
          transition={{ duration: 3.2, delay: i * 1.05, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
      <motion.div
        className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_0_18px_rgb(120_170_255_/_0.9)]"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 64 72" className="h-[86px] w-[76px]" aria-hidden="true">
          <path d="M32 3 58 13v19c0 17-11 29-26 37C17 61 6 49 6 32V13z" fill="rgb(255 255 255 / 0.12)" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
        <LockKeyhole className="absolute top-[42%] left-1/2 size-8 -translate-x-1/2 -translate-y-1/2" strokeWidth={2.2} aria-hidden="true" />
      </motion.div>
    </div>
  )
}

function TrustCard({ r, reduce }) {
  const v = VISUALS[r.icon]
  const Icon = v.icon
  return (
    <div className="group relative h-full min-h-[260px] overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#ffffff_45%,#eef2ff)] shadow-[0_18px_44px_-26px_rgb(30_45_140_/_0.45)] ring-1 ring-[#e3e8fb] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-26px_rgb(30_45_140_/_0.55)] hover:ring-brand/25 xl:min-h-[300px]">
      {/* visual on the right, fading into the card */}
      {v.shield ? (
        <ShieldVisual reduce={reduce} />
      ) : (
        <div className="absolute inset-y-0 right-0 w-[48%] overflow-hidden [mask-image:linear-gradient(to_left,black_45%,transparent_95%)]">
          <img
            src={v.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full scale-[1.08] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
            style={{ objectPosition: v.position }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(238_242_255_/_0.9),transparent)]" />
        </div>
      )}

      {/* copy */}
      <div className="relative max-w-[64%] p-5 sm:max-w-[60%] sm:p-6 xl:max-w-[64%]">
        <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand ring-[6px] ring-brand-50/50 transition-all duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon className="size-[22px]" strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-[17px] leading-[22px] font-bold text-ink">{r.title}</h3>
        <p className="mt-2 text-[13.5px] leading-[20px] text-muted">{r.text}</p>
      </div>
    </div>
  )
}

export function TrustSection() {
  const reduce = useReducedMotion()
  return (
    <section id="about" aria-labelledby="trust-title" className="relative overflow-hidden pt-16 pb-4 sm:pt-[62px]">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f5f7ff_45%,#ffffff_100%)]" />
        <div className="absolute -top-24 -right-40 size-[460px] rounded-full bg-[radial-gradient(circle,rgb(56_79_233_/_0.22),transparent_68%)]" />
        <svg viewBox="0 0 300 300" className="absolute -top-20 -left-24 size-[320px] text-brand/15" fill="none">
          <circle cx="40" cy="40" r="200" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="150" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="container-site relative">
        {/* graduation cap with a dashed flight path */}
        <div aria-hidden="true" className="pointer-events-none absolute top-[-6px] right-4 hidden lg:block">
          <motion.div
            animate={reduce ? undefined : { rotate: [0, -8, 4, 0], y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <GraduationCap className="size-14 text-navy" strokeWidth={1.4} />
          </motion.div>
          <svg viewBox="0 0 120 40" className="absolute top-12 left-6 h-10 w-[120px]" fill="none">
            <motion.path
              d="M4 8c16 22 44 30 66 18 14-8 28-10 46-2"
              stroke="var(--color-brand)"
              strokeWidth="1.6"
              strokeDasharray="4 5"
              strokeLinecap="round"
              animate={reduce ? undefined : { strokeDashoffset: [0, -36] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>

        <div className="text-center">
          <Reveal as="h2" id="trust-title" className="heading-lg text-[clamp(1.75rem,3.8vw,2.5rem)] text-ink">
            Reasons to Trust <span className="text-brand">Our Tutors</span>
          </Reveal>
          <Reveal as="p" delay={0.08} className="mx-auto mt-3 max-w-[690px] text-[15px] leading-6 text-muted sm:text-[16px]">
            Every tutor is verified, carefully selected and matched to your child, so learning feels personal from the very
            first session.
          </Reveal>
          <Reveal delay={0.14} className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-brand" aria-hidden="true" />
        </div>

      </div>

      {/* cards: two per row on tablet/laptop, four in a wider row on large screens */}
      <RevealGroup as="ul" className="relative mx-auto mt-10 grid max-w-[1120px] gap-5 px-4 sm:grid-cols-2 sm:px-5 xl:max-w-[1320px] xl:grid-cols-4 xl:gap-4" stagger={0.1}>
        {TRUST_REASONS.map((r) => (
          <RevealItem as="li" key={r.title}>
            <TrustCard r={r} reduce={reduce} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
