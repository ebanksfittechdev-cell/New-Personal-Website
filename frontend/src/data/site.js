// Site copy and configuration: navigation, section headings, hero prompts,
// command palette entries and 3D colors.

export const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const sections = {
  experience: {
    eyebrow: 'Experience',
    title: 'Where I learned the problems.',
    description: 'Four years across grocery and food service: the stockroom, the line and the front end. That’s where my software ideas come from.',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Things I’ve built.',
    description: 'Agentic tools, full-stack apps and machine-learning models, each one built and shipped end to end.',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'The toolkit.',
    description: 'What I reach for to take an idea from a problem on the sales floor to a working app.',
  },
  about: {
    eyebrow: 'About',
    title: 'A little about me.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something together.',
    description: 'I’m looking for software roles, especially agentic and retail tech. If you’re hiring or have a project in mind, reach out.',
  },
}

export const hero = {
  promptPrefix: 'Jump to',
  // Typed out one after another in the hero prompt bar (it opens the ⌘K jump menu)
  prompts: ['the hackathon invoice reviewer', 'my POS & inventory system', 'my tech stack', 'how to reach me'],
  // Quick-start chips under the prompt bar. `target` is a section id.
  suggestions: [
    { label: 'See projects', target: 'projects', icon: 'grid' },
    { label: 'Tech stack', target: 'skills', icon: 'layers' },
    { label: 'View experience', target: 'experience', icon: 'briefcase' },
    { label: 'Get in touch', target: 'contact', icon: 'mail' },
  ],
}

// Command palette (⌘K). `type`: section | link | copy | theme
// For `copy`, `target` names the profile field to copy (email or phone).
export const commands = [
  { id: 'go-top', group: 'Navigate', label: 'Home', type: 'section', target: 'top', icon: 'home' },
  { id: 'go-projects', group: 'Navigate', label: 'Projects', type: 'section', target: 'projects', icon: 'grid' },
  { id: 'go-skills', group: 'Navigate', label: 'Skills', type: 'section', target: 'skills', icon: 'layers' },
  { id: 'go-experience', group: 'Navigate', label: 'Experience', type: 'section', target: 'experience', icon: 'briefcase' },
  { id: 'go-about', group: 'Navigate', label: 'About', type: 'section', target: 'about', icon: 'user' },
  { id: 'go-contact', group: 'Navigate', label: 'Contact', type: 'section', target: 'contact', icon: 'mail' },
  { id: 'copy-email', group: 'Actions', label: 'Copy email address', type: 'copy', target: 'email', icon: 'copy' },
  { id: 'copy-phone', group: 'Actions', label: 'Copy phone number', type: 'copy', target: 'phone', icon: 'phone' },
  { id: 'toggle-theme', group: 'Actions', label: 'Toggle light / dark', type: 'theme', icon: 'contrast' },
  { id: 'open-github', group: 'Links', label: 'GitHub', type: 'link', target: 'github', icon: 'external' },
  { id: 'open-linkedin', group: 'Links', label: 'LinkedIn', type: 'link', target: 'linkedin', icon: 'external' },
]

// Colors used by the 3D scenes, per theme.
// Hero (celestial): planet bands, ring, atmosphere, moon, small planet, stardust.
export const sceneColors = {
  dark: {
    orb: '#8b8cff',
    glow: '#5eead4',
    accent: '#f472b6',
    disc: '#a5b4fc',
    fog: '#08090a',
    planet: '#4c4bb8',
    planetBand: '#c4b5fd',
    ring: '#e0d7ff',
    atmosphere: '#7dd3fc',
    moon: '#a8a29e',
    smallPlanet: '#f472b6',
    smallPlanetBand: '#fdba74',
    stardust: '#c7d2fe',
  },
  light: {
    orb: '#6d6af5',
    glow: '#14b8a6',
    accent: '#ec4899',
    disc: '#c7d2fe',
    fog: '#fbfbfa',
    planet: '#5b5bd6',
    planetBand: '#a78bfa',
    ring: '#6366f1',
    atmosphere: '#38bdf8',
    moon: '#78716c',
    smallPlanet: '#ec4899',
    smallPlanetBand: '#fb923c',
    stardust: '#6366f1',
  },
}

export const footer = {
  note: 'Designed & built by me with React and Three.js.',
}
