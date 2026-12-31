export type SkillCategoryId =
  | 'programming'
  | 'ai-ml'
  | 'full-stack'
  | 'data'
  | 'tools'

export type SkillCategory = {
  id: SkillCategoryId
  label: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    skills: ['Python', 'JavaScript', 'Java'],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'XGBoost', 'NLP', 'LangChain', 'LangGraph'],
  },
  {
    id: 'full-stack',
    label: 'Full Stack',
    skills: ['React', 'FastAPI', 'Flask', 'Node.js', 'Streamlit'],
  },
  {
    id: 'data',
    label: 'Data',
    skills: ['MySQL', 'PostgreSQL', 'FAISS'],
  },
  {
    id: 'tools',
    label: 'Engineering Tools',
    skills: ['Git', 'GitHub', 'GitLab', 'Docker', 'Postman'],
  },
]
