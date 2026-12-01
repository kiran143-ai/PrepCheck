// Course catalogue — single source for the Courses page, the homepage subject
// cards, and the booking/contact form dropdowns.

// ---------------------------------------------------------------- form values
// `formSubject` values below must match one of these options.
export const SUBJECT_GROUPS = [
  { label: 'Test prep', options: ['SAT Preparation', 'AP Exam Prep', 'Competitive Exams (AMC, Math Kangaroo)'] },
  { label: 'School subjects', options: ['Academic Core (Grades 1–10)', 'Mathematics', 'Science', 'English'] },
  { label: 'Skills & programs', options: ['Coding', 'AI & Innovation', 'Creative & Language Programs'] },
]
export const SUBJECT_OTHER = 'Not sure yet'

// Curriculum dropdown in the booking form.
export const CURRICULUM = {
  US: 'Common Core State Standards (US)',
  UK: 'GCSE / IGCSE (UK)',
  IB: 'IB (International Baccalaureate)',
  INDIA: 'ICSE / CBSE / NIOS (India)',
}
export const CURRICULA = [CURRICULUM.US, CURRICULUM.UK, CURRICULUM.IB, CURRICULUM.INDIA]

// ------------------------------------------------------------------- programs
export const SAT_PROGRAM = {
  id: 'sat',
  badge: 'Featured Program',
  title: 'SAT Test Prep',
  text: 'Our flagship program to help students achieve top SAT scores with expert guidance, proven strategies and personalized coaching.',
  features: [
    { icon: 'Target', label: 'Personalized Study Plan' },
    { icon: 'ChartColumn', label: 'Practice & Mock Tests' },
    { icon: 'GraduationCap', label: 'Expert SAT Tutors' },
  ],
  items: ['Full SAT preparation', 'SAT Math', 'SAT Reading & Writing', 'Mock tests & score review'],
  formSubject: 'SAT Preparation',
}

export const AP_PROGRAM = {
  id: 'ap',
  title: 'AP Exam Prep',
  text: 'Comprehensive preparation for AP® exams with in-depth subject coverage, practice tests, and expert support.',
  subjects: [
    { name: 'AP Biology', icon: 'Leaf' },
    { name: 'AP Calculus AB & BC', icon: 'Pi' },
    { name: 'AP Chemistry', icon: 'FlaskConical' },
    { name: 'AP Computer Science', icon: 'CodeXml' },
    { name: 'AP Physics', icon: 'Atom' },
    { name: 'AP Precalculus', icon: 'TrendingUp' },
    { name: 'AP Statistics', icon: 'ChartColumn' },
  ],
  formSubject: 'AP Exam Prep',
}

// `tone` maps to a colour set in ProgramCategories.jsx.
export const COURSE_CATEGORIES = [
  {
    id: 'competitive',
    title: 'Competitive Exams',
    text: 'AMC 8, AMC 10, AMC 12, Math Kangaroo and more',
    items: ['AMC 8', 'AMC 10', 'AMC 12', 'Math Kangaroo'],
    icon: 'GraduationCap',
    tone: 'blue',
    formSubject: 'Competitive Exams (AMC, Math Kangaroo)',
  },
  {
    id: 'academic-core',
    title: 'Academic Core Subjects',
    text: 'Maths, English and Science (Grades 1–10)',
    items: ['Maths', 'English', 'Science'],
    icon: 'BookOpen',
    tone: 'orange',
    formSubject: 'Academic Core (Grades 1–10)',
  },
  {
    id: 'math',
    title: 'Math',
    text: 'Algebra 1, Algebra 2 and Geometry',
    items: ['Algebra 1', 'Algebra 2', 'Geometry'],
    icon: 'SquareRadical',
    tone: 'green',
    formSubject: 'Mathematics',
  },
  {
    id: 'science',
    title: 'Science',
    text: 'Physics, Chemistry and Biology',
    items: ['Physics', 'Chemistry', 'Biology'],
    icon: 'FlaskConical',
    tone: 'violet',
    formSubject: 'Science',
  },
  {
    id: 'coding',
    title: 'Coding',
    text: 'Python, Web & App Development, Scratch, Java, JavaScript, HTML',
    items: ['Python', 'Web Development', 'App Development', 'Scratch', 'Java', 'JavaScript', 'HTML'],
    icon: 'CodeXml',
    tone: 'sky',
    formSubject: 'Coding',
  },
  {
    id: 'ai',
    title: 'AI & Innovation',
    text: 'Real websites and functional applications, AI-powered games, videos, animations, digital content, music, prompt engineering & more',
    items: ['AI applications', 'AI-powered games', 'Websites', 'Videos & animations', 'Digital content & music', 'Prompt engineering', 'Generative AI'],
    icon: 'Cpu',
    tone: 'pink',
    formSubject: 'AI & Innovation',
  },
  {
    id: 'creative',
    title: 'Creative & Language Programs',
    text: 'Music, audio & creative projects, startup ideas, branding & entrepreneurship, 3D designs, virtual spaces, and regional languages like Hindi, Spanish, French, and German.',
    items: ['Music & audio projects', 'Startup ideas & entrepreneurship', 'Branding', '3D design', 'Virtual spaces', 'Hindi', 'Spanish', 'French', 'German'],
    languages: ['Hindi', 'Spanish', 'French', 'German'],
    icon: 'Music',
    tone: 'indigo',
    formSubject: 'Creative & Language Programs',
    wide: true,
  },
]

/** Everything a visitor can enquire about, for the contact form's category → course selects. */
export const ENQUIRY_PROGRAMS = [
  { id: SAT_PROGRAM.id, title: SAT_PROGRAM.title, items: SAT_PROGRAM.items, formSubject: SAT_PROGRAM.formSubject },
  { id: AP_PROGRAM.id, title: AP_PROGRAM.title, items: AP_PROGRAM.subjects.map((s) => s.name), formSubject: AP_PROGRAM.formSubject },
  ...COURSE_CATEGORIES.map(({ id, title, items, formSubject }) => ({ id, title, items, formSubject })),
]

// --------------------------------------------------------------------- boards
// `curriculum` pre-fills the booking form (must be one of CURRICULA, or omitted).
export const BOARDS = [
  {
    title: 'Common Core (US)',
    icon: 'BookOpen',
    text: 'Learning aligned with the Common Core State Standards for Math and English Language Arts.',
    tags: ['K–12', 'Math', 'English', 'Science'],
    curriculum: CURRICULUM.US,
  },
  {
    title: 'GCSE / IGCSE (UK)',
    icon: 'ShieldCheck',
    text: 'Structured courses and exam preparation for Cambridge and Edexcel GCSE and IGCSE.',
    tags: ['GCSE', 'IGCSE', 'A Level'],
    curriculum: CURRICULUM.UK,
  },
  {
    title: 'IB (International Baccalaureate)',
    icon: 'Globe',
    text: 'Concept-driven learning designed for the IB’s global curriculum.',
    tags: ['PYP', 'MYP', 'DP'],
    curriculum: CURRICULUM.IB,
  },
  {
    title: 'ICSE (India)',
    icon: 'GraduationCap',
    text: 'In-depth and board-aligned preparation for ICSE students.',
    tags: ['Class 6–10', 'All Subjects'],
    curriculum: CURRICULUM.INDIA,
  },
  {
    title: 'CBSE (India)',
    icon: 'FileText',
    text: 'Subject-wise courses and practice based on the CBSE / NCERT curriculum.',
    tags: ['Class 6–12', 'All Subjects'],
    curriculum: CURRICULUM.INDIA,
  },
  {
    title: 'NIOS (India)',
    icon: 'Landmark',
    text: 'Flexible, self-paced support for National Institute of Open Schooling learners.',
    tags: ['Secondary', 'Senior Secondary'],
    curriculum: CURRICULUM.INDIA,
  },
]

/** Number of course categories shown on the Courses page. */
export const CATEGORY_COUNT = COURSE_CATEGORIES.length
