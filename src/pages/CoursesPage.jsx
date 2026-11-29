import { ApSection } from '../components/courses/ApSection'
import { BoardsSection } from '../components/courses/BoardsSection'
import { CoursesHero } from '../components/courses/CoursesHero'
import { ProgramCategories } from '../components/courses/ProgramCategories'
import { SatFeature } from '../components/courses/SatFeature'
import { CtaSection } from '../components/sections/CtaSection'
import { usePageTitle } from '../hooks/usePageTitle'

export default function CoursesPage() {
  usePageTitle('Courses — PrepCheck')
  return (
    <>
      <CoursesHero />
      <SatFeature />
      <ApSection />
      <ProgramCategories />
      <BoardsSection />
      <CtaSection
        eyebrow="Personalised guidance"
        title="Can’t Find What You’re Looking For?"
        description="Get personalized course recommendations from our academic experts. Tell us about your child and we’ll create a learning plan that fits their goals."
        uppercase={false}
      />
    </>
  )
}
