import { img } from './images'

/*
 * Student Success carousel ("The Names Behind the Numbers").
 *
 * ⚠️  SAMPLE DATA. The profiles below are placeholders for design review only. They are
 * NOT real PrepCheck students or results. Replace them with genuine outcomes (names only
 * with the family's permission) and then set STUDENTS_ARE_SAMPLES to false.
 * While it is true, the section shows a "Sample profiles — replace before launch" notice.
 *
 * Add as many profiles as you like; the carousel adapts. Fields:
 *   name         Student name as approved, e.g. "Ananya R."
 *   photo        Image URL (portrait, ideally ≥ 600px wide)
 *   position     Optional CSS object-position for the crop, e.g. '50% 30%'
 *   score        Headline result, e.g. "SAT: 1560" or "AP: 5/5 (Math, CS)"
 *   university   Admitted-to university
 *   crest        { initials, color } — drawn monogram shown when no `logo` is given
 *   logo         Optional URL of the university logo (use only with permission)
 *   badge        Optional highlight, e.g. "Top Score" or "Top Admit"
 *   tone         Card backdrop: 'violet' | 'blue' | 'pink' | 'amber' | 'sky'
 */
export const STUDENTS_ARE_SAMPLES = true

export const STUDENTS = [
  {
    name: 'Ananya R.',
    photo: img['campus-student-red'],
    position: '50% 35%',
    score: 'SAT: 1580',
    university: 'Cornell University',
    crest: { initials: 'CU', color: '#b31b1b' },
    tone: 'violet',
  },
  {
    name: 'Ishaan M.',
    photo: img['student-boy-reading'],
    position: '50% 18%',
    score: 'SAT: 1560',
    university: 'UC Berkeley',
    crest: { initials: 'UCB', color: '#003262' },
    badge: 'Top Score',
    tone: 'blue',
  },
  {
    name: 'Riya S.',
    photo: img['campus-student-yellow'],
    position: '50% 30%',
    score: 'AP: 5/5 (Math, CS)',
    university: 'University of Toronto',
    crest: { initials: 'UofT', color: '#1e3765' },
    tone: 'pink',
  },
  {
    name: 'Arjun K.',
    photo: img['student-boy-library'],
    position: '50% 32%',
    score: 'SAT: 1540',
    university: 'Purdue University',
    crest: { initials: 'PU', color: '#8e6f3e' },
    badge: 'Top Admit',
    tone: 'sky',
  },
]
