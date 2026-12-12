// Skills grouped by category. The logo for each skill is images/skills/<id>.svg
// (run `npm run icons` after adding a new one to scripts/copy-skill-icons.mjs).
// A skill without a logo file shows a monogram instead.
// `mono: true` marks white logos that need darkening in light mode.
// The "used in N projects" count is worked out from the tags in projects.js;
// `note` replaces it for tools used everywhere.
const logos = import.meta.glob('./images/skills/*.svg', { eager: true, import: 'default' })
const logo = (id) => logos[`./images/skills/${id}.svg`] ?? null

export const skillCategories = [
  { id: 'languages', label: 'Languages', description: 'What I write every day.' },
  { id: 'frontend', label: 'Frontend', description: 'Interfaces people actually enjoy using.' },
  { id: 'backend', label: 'Backend & Data', description: 'APIs, auth and the databases behind them.' },
  { id: 'ai', label: 'AI & ML', description: 'Agents and models that make decisions useful.' },
  { id: 'tools', label: 'Tools & Deploy', description: 'Shipping it and keeping it running.' },
]

const list = [
  // languages
  { id: 'python', name: 'Python', category: 'languages', color: '#3776AB' },
  { id: 'javascript', name: 'JavaScript', category: 'languages', color: '#F7DF1E' },
  { id: 'sql', name: 'SQL', category: 'languages', color: '#6C9BD2' },
  { id: 'html', name: 'HTML', category: 'languages', color: '#E34F26' },
  { id: 'css', name: 'CSS', category: 'languages', color: '#8B5CF6' },
  // frontend
  { id: 'react', name: 'React', category: 'frontend', color: '#61DAFB' },
  { id: 'vite', name: 'Vite', category: 'frontend', color: '#9135FF' },
  { id: 'chartjs', name: 'Chart.js', category: 'frontend', color: '#FF6384' },
  // backend & data
  { id: 'flask', name: 'Flask', category: 'backend', color: '#EDEDED', mono: true },
  { id: 'sqlalchemy', name: 'SQLAlchemy', category: 'backend', color: '#D71F00' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'backend', color: '#6C9BD2' },
  { id: 'sqlite', name: 'SQLite', category: 'backend', color: '#4FA3D1' },
  // ai & ml
  { id: 'gemini', name: 'Gemini & Google ADK', category: 'ai', color: '#8E75B2' },
  { id: 'scikitlearn', name: 'scikit-learn', category: 'ai', color: '#F7931E' },
  { id: 'pandas', name: 'pandas', category: 'ai', color: '#A78BFA' },
  // tools & deploy
  { id: 'git', name: 'Git', category: 'tools', color: '#F03C2E', note: 'Every project' },
  { id: 'github', name: 'GitHub', category: 'tools', color: '#EDEDED', mono: true, note: 'Every project' },
  { id: 'render', name: 'Render', category: 'tools', color: '#EDEDED', mono: true },
  { id: 'vercel', name: 'Vercel', category: 'tools', color: '#EDEDED', mono: true },
]

export const skills = list.map((skill) => ({ ...skill, logo: logo(skill.id) }))
