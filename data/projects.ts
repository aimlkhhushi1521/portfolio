export type ProjectCategory = 'ai-ml' | 'security' | 'rag' | 'full-stack'

export type ProjectMetric = {
  value: string
  label: string
}

export type ProjectGraphicId = 'medagentix' | 'sqli' | 'notes-motion' | 'ecommerce'

export type Project = {
  index: string
  slug: string
  title: string
  summary: string
  category: ProjectCategory
  categoryLabel: string
  graphic: ProjectGraphicId
  stack: string[]
  metrics?: ProjectMetric[]
  bentoSpan: 'wide' | 'narrow'
  /** Leave undefined until a real URL exists. */
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    index: '01',
    slug: 'medagentix-ai',
    title: 'MedAgentix AI',
    category: 'ai-ml',
    categoryLabel: 'AI / ML / Multi-Agent Systems',
    summary:
      'An AI-powered Clinical Decision Support System using ensemble machine learning, multi-agent orchestration and medical LLMs for disease prediction, risk assessment and patient triage.',
    graphic: 'medagentix',
    stack: ['React', 'FastAPI', 'LangGraph', 'XGBoost', 'Llama.cpp', 'PostgreSQL'],
    bentoSpan: 'wide',
    featured: true,
  },
  {
    index: '02',
    slug: 'sql-injection-detection-system',
    title: 'SQL Injection Detection System',
    category: 'security',
    categoryLabel: 'Cybersecurity / Machine Learning',
    summary:
      'A hybrid SQL injection detection platform combining rule-based detection with Random Forest classification.',
    graphic: 'sqli',
    metrics: [
      { value: '1,000+', label: 'SQL queries analyzed' },
      { value: '95%+', label: 'Detection accuracy' },
    ],
    stack: ['Flask', 'React', 'MySQL', 'Machine Learning', 'Docker', 'GitLab CI/CD'],
    bentoSpan: 'narrow',
    featured: true,
  },
  {
    index: '03',
    slug: 'notes-motion',
    title: 'NOTES_MOTION',
    category: 'rag',
    categoryLabel: 'Generative AI / RAG',
    summary:
      'A document intelligence chatbot processing 100+ PDF documents through semantic vector retrieval and LLM-powered responses.',
    graphic: 'notes-motion',
    metrics: [{ value: '100+', label: 'PDF documents processed' }],
    stack: ['Python', 'LangChain', 'LLM', 'FAISS', 'Streamlit'],
    bentoSpan: 'narrow',
  },
  {
    index: '04',
    slug: 'e-commerce-website',
    title: 'E-Commerce Website',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Development',
    summary:
      'A full-stack e-commerce platform with 20+ products and a custom quotation system supporting 50+ active users.',
    graphic: 'ecommerce',
    metrics: [
      { value: '20+', label: 'Products catalogued' },
      { value: '50+', label: 'Active users' },
    ],
    stack: ['React', 'Node.js', 'MySQL', 'REST APIs'],
    bentoSpan: 'wide',
  },
]
