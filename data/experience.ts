export type ExperienceItem = {
  index: string
  company: string
  role: string
  period: string
  highlights: string[]
  metrics?: string[]
}

export type CertificationItem = {
  id: string
  issuer: string
  title: string
  code?: string
  featured?: boolean
}

export type AchievementItem = {
  id: string
  rank: string
  title: string
  event: string
}

export const experiences: ExperienceItem[] = [
  {
    index: '01',
    company: 'Fintrix Company Pvt. Ltd.',
    role: 'QA Tester',
    period: 'May – November 2026',
    highlights: [
      'Executed 100+ functional, regression, API and database test cases.',
      'Tested financial trading platform features across Agile sprints.',
      'Validated deliverables against acceptance criteria.',
      'Collaborated with developers to resolve defects before releases.',
    ],
    metrics: ['100+ Test Cases', 'Agile Sprints', 'API & DB QA'],
  },
  {
    index: '02',
    company: 'Stemsage Company Pvt. Ltd.',
    role: 'Software Intern',
    period: 'August – October 2025',
    highlights: [
      'Developed 3+ client-focused prototypes.',
      'Reduced turnaround time by 30%.',
      'Contributed to scalable solutions serving 100+ monthly users.',
    ],
    metrics: ['3+ Prototypes', '30% Faster', '100+ Monthly Users'],
  },
]

// Intentionally no invented certification IDs or verification URLs.
export const certifications: CertificationItem[] = [
  {
    id: 'dp-700',
    issuer: 'Microsoft',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    code: 'DP-700',
    featured: true,
  },
  {
    id: 'ms-genai',
    issuer: 'Microsoft',
    title: 'Microsoft Career Essentials in Generative AI',
  },
]

export const achievements: AchievementItem[] = [
  {
    id: 'tycoon-tank',
    rank: '1st Place',
    title: 'Tycoon Tank Idea Pitching Competition',
    event: 'National Level Technical Symposium',
  },
]
