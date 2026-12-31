export const colors = {
  background: '#101210',
  surface: '#171B17',
  card: '#1C241B',
  primary: '#B7FF3C',
  accent: '#65D98A',
  text: '#E8F0E5',
  textMuted: '#A3ADA0',
  border: '#303830',
} as const

export const motion = {
  ease: [0.22, 1, 0.36, 1] as const,
  duration: 0.6,
  stagger: 0.08,
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const
