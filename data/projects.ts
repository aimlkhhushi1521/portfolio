export type ProjectCategory = 'ai-ml' | 'full-stack' | 'testing' | 'devops'

export type Project = {
  slug: string
  title: string
  summary: string
  category: ProjectCategory
  stack: string[]
  /** Leave undefined until a real URL exists. */
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-ml': 'AI / ML',
  'full-stack': 'Full-Stack',
  testing: 'Testing',
  devops: 'DevOps',
}

// Intentionally empty: projects are added with real details in the next step.
export const projects: Project[] = []
