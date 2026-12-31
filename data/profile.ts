export type SocialLink = {
  label: string
  href: string
}

export type FocusArea = {
  id: string
  title: string
  summary: string
  keywords: string[]
}

export const profile = {
  name: 'Khushi Ahire',
  handle: 'khushi.ahire',
  role: 'AI/ML Engineer & Full-Stack Developer',
  tagline: 'Building Intelligent Systems.',
  taglineSecondary: 'Engineering Them for Reality.',
  intro:
    'Final-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I build intelligent applications, ship full-stack products, test them for quality and understand how they get deployed.',
  education: {
    degree: 'B.Tech, Computer Science Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'R. C. Patel Institute of Technology',
    location: 'Shirpur, Maharashtra, India',
    status: 'Final Year',
  },
  timezone: 'Asia/Kolkata',
  // Add real links here when ready — left empty so nothing is invented.
  socials: [] as SocialLink[],
  email: '',
  resumeUrl: '',
}

export const focusAreas: FocusArea[] = [
  {
    id: 'ai',
    title: 'Intelligent Applications',
    summary: 'Turning machine learning models into features people can actually use.',
    keywords: ['Machine Learning', 'AI Integration', 'Data'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Products',
    summary: 'Designing and building complete products, from interface to API to database.',
    keywords: ['Frontend', 'Backend', 'APIs'],
  },
  {
    id: 'quality',
    title: 'Software Quality',
    summary: 'Testing software so it behaves correctly before and after it ships.',
    keywords: ['Testing', 'Debugging', 'Reliability'],
  },
  {
    id: 'deploy',
    title: 'Deployment Workflows',
    summary: 'Understanding how code moves from a laptop to production.',
    keywords: ['CI/CD', 'Cloud', 'Environments'],
  },
]
