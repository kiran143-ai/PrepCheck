import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, GraduationCap, Route, Target } from 'lucide-react'
import { img } from '../../data/images'
import { ConsultationForm } from '../ConsultationForm'
import { DEMO_SECTION_ID } from '../DemoContext'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'

const POINTS = [
  { icon: Target, title: 'Personalised Guidance', text: 'Based on your child’s goals and profile.' },
  { icon: GraduationCap, title: 'Right Program Fit', text: 'SAT, AP, school subjects, coding, languages and more.' },
  { icon: Route, title: 'A Clear Roadmap', text: 'Actionable next steps for lasting success.' },
]

/** Blob-framed student photo between the copy and the form (large screens). */
function StudentBlob({ reduce }) {
  const blob = 'M168 8c58-10 104 30 118 86 12 48-6 82 2 128 9 52 40 92 18 146-24 58-94 84-160 74C76 432 22 390 8 326-6 262 26 222 22 168 18 112 34 60 76 32 102 16 132 14 168 8Z'
  return (
    <div className="relative h-[460px] w-[310px]" aria-hidden="true">
      <motion.svg
        viewBox="0 0 310 460"
        className="absolute inset-0 size-full"
        animate={reduce ? undefined : { rotate: [0, 3, 0], scale: [1, 1.02, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="consult-blob" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#4f6bff" />
            <stop offset="1" stopColor="#2c41d6" />
          </linearGradient>
        </defs>
        <path d={blob} fill="url(#consult-blob)" transform="translate(18 -6)" />
      </motion.svg>
      <svg viewBox="0 0 310 460" className="absolute inset-0 size-full drop-shadow-[0_30px_40px_rgb(20_40_140_/_0.35)]">
        <defs>
          <clipPath id="consult-photo">
            <path d={blob} transform="translate(-6 18) scale(0.96)" />
          </clipPath>
        </defs>
        <image href={img['sat-coaching']} x="-30" y="0" width="370" height="470" preserveAspectRatio="xMidYMid slice" clipPath="url(#consult-photo)" />
      </svg>
    </div>
  )
}

/** Homepage "Book a Free Consultation" section — hosts the page-wide booking form (#get-started). */
export function ConsultationSection() {
  const reduce = useReducedMotion()
  return (
    <section id={DEMO_SECTION_ID} aria-labelledby="consult-title" className="relative mt-20 scroll-mt-16 overflow-hidden py-16 sm:py-20 lg:mt-24 lg:py-24">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#f3f6ff_0%,#eef2ff_45%,#e4ebff_100%)]" />
        <div className="absolute -top-40 right-[-10%] size-[640px] rounded-full bg-[radial-gradient(circle,rgb(56_79_233_/_0.22),transparent_66%)]" />
        <div className="absolute -bottom-48 -left-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(124_140_255_/_0.22),transparent_66%)]" />
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[140px] w-full">
          <path d="M0 120C240 60 420 160 700 140S1160 60 1440 110V200H0Z" fill="#dfe6ff" opacity="0.8" />
          <path d="M0 160C300 120 560 200 860 180S1260 130 1440 160V200H0Z" fill="#fff" />
        </svg>
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[90px] w-full rotate-180">
          <path d="M0 160C300 120 560 200 860 180S1260 130 1440 160V200H0Z" fill="#fff" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-5 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_250px_480px] xl:gap-0">
        {/* copy */}
        <div className="text-center lg:text-left xl:pr-6">
          <Reveal className="mx-auto flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold tracking-[0.06em] text-brand uppercase shadow-[0_8px_24px_-12px_rgb(30_45_140_/_0.4)] lg:mx-0">
            <CalendarDays className="size-4" aria-hidden="true" />
            Book a Free Consultation
          </Reveal>
          <Reveal as="h2" id="consult-title" delay={0.05} className="heading-xl relative mt-6 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] text-navy">
            <svg viewBox="0 0 40 34" aria-hidden="true" className="absolute top-[-0.35em] left-[7.6em] hidden h-[0.55em] w-[0.65em] sm:block">
              <g stroke="var(--color-sun)" strokeWidth="3.4" strokeLinecap="round">
                <path d="M6 30l6-12" /><path d="M18 26l10-14" /><path d="M24 32l14-6" />
              </g>
            </svg>
            Let’s Build Your Learning Journey{' '}
            <span className="relative inline-block text-brand">
              Together!
              <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2.5 left-[4%] h-3.5 w-[96%]">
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
          </Reveal>
          <Reveal as="p" delay={0.1} className="mx-auto mt-6 max-w-[500px] text-[16px] leading-[26px] text-muted lg:mx-0">
            Get a personalised consultation with our academic experts to understand your goals, explore the right programs and
            create a roadmap for success.
          </Reveal>

          <RevealGroup as="ul" className="mx-auto mt-8 max-w-[460px] space-y-4 text-left lg:mx-0" stagger={0.1}>
            {POINTS.map(({ icon: Icon, title, text }) => (
              <RevealItem as="li" key={title} className="group flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-[0_10px_26px_-14px_rgb(30_45_140_/_0.5)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[16.5px] font-bold text-navy">{title}</span>
                  <span className="mt-0.5 block text-[14px] leading-5 text-muted">{text}</span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
            <div className="flex">
              {[img['avatar-1'], img['avatar-2'], img['avatar-3']].map((src, i) => (
                <img key={i} src={src} alt="" width={44} height={44} loading="lazy" className="-ml-3 size-11 rounded-full object-cover ring-[3px] ring-white first:ml-0" />
              ))}
            </div>
            <div className="h-10 w-px bg-navy/15" aria-hidden="true" />
            <p className="text-left text-[14px] leading-tight text-muted">
              Trusted by
              <span className="block text-[17px] font-extrabold text-navy">
                <span className="text-brand">500+</span> Families
              </span>
            </p>
          </Reveal>
        </div>

        {/* photo (xl only) */}
        <Reveal delay={0.1} y={40} className="relative z-0 hidden justify-center xl:-mr-24 xl:flex">
          <StudentBlob reduce={reduce} />
        </Reveal>

        {/* form */}
        <Reveal delay={0.15} y={36} className="relative z-10 mx-auto w-full max-w-[560px] lg:max-w-none">
          <ConsultationForm />
        </Reveal>
      </div>
    </section>
  )
}
