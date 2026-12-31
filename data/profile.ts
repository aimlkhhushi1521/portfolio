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
  handle: 'khushi.dev',
  role: 'AI/ML Engineer & Full-Stack Developer',
  status: 'OPEN TO ENGINEERING OPPORTUNITIES',
  tagline: 'Building Intelligent Systems.',
  taglineSecondary: 'Engineering Them for Reality.',
  intro:
    "I'm Khushi Ahire, an AI/ML engineer and full-stack developer passionate about building intelligent, reliable and practical software solutions.",
  specializations: [
    'AI/ML ENGINEERING',
    'FULL-STACK DEVELOPMENT',
    'DATA ENGINEERING',
    'QUALITY ENGINEERING',
  ],
  education: {
    degree: 'B.Tech, Computer Science Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'R. C. Patel Institute of Technology',
    location: 'Shirpur, Maharashtra, India',
    cgpa: '8.7',
    status: 'Final Year',
  },
  timezone: 'Asia/Kolkata',
  // Add real links here when ready — left empty so nothing is invented.
  socials: [] as SocialLink[],
  linkedinUrl: 'https://www.linkedin.com/in/khushi-ahire-150509soni12/',
  githubUrl: 'https://github.com/aimlkhhushi1521/',
  email: 'dhanshreeahire081@gmail.com',
  resumeUrl: 'https://drive.google.com/file/d/1a-aGpUwJgGUPKg-riSbxM_UkIWWo3Vi9/view?usp=sharing',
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
