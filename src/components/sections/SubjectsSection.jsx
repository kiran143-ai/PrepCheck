import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SUBJECTS } from '../../data/content'
import { useDemo } from '../DemoContext'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function SubjectsSection() {
  const { openDemo } = useDemo()
  return (
    <section id="courses" aria-labelledby="subjects-title" className="container-site pt-24 lg:pt-[137px]">
      <SectionHeading
        id="subjects-title"
        title="Get Help with All Your School Subjects"
        subtitle="Expert tutors for core subjects, coding and languages — plus SAT and AP test prep."
      />
      <RevealGroup as="ul" className="mt-10 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-3" stagger={0.06}>
        {SUBJECTS.map((s) => (
          <RevealItem as="li" key={s.name}>
            <button
              type="button"
              onClick={() => openDemo({ subject: s.formSubject })}
              className="group block w-full rounded-2xl text-left"
              aria-label={`${s.name}: ${s.text} Book a ${s.name} demo`}
            >
              <span className="block overflow-hidden rounded-2xl">
                <img
                  src={s.src}
                  alt=""
                  width={257}
                  height={193}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[257/193] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </span>
              <span className="mt-3 block text-[15px] font-bold sm:text-[16px] text-ink transition-colors group-hover:text-brand">{s.name}</span>
              <span className="mt-1 block text-[13px] leading-[19px] text-muted sm:text-[14px] sm:leading-[21px]">{s.text}</span>
            </button>
          </RevealItem>
        ))}
      </RevealGroup>
      <Reveal className="mt-10 text-center">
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
