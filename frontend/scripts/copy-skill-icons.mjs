// Copies brand logos from simple-icons into src/data/images/skills/<id>.svg,
// filled with the brand color and given a fixed size so they also work as 3D textures.
// Usage: npm run icons
// To add a skill, add an entry here, run the script, then add it to src/data/skills.js.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const skillsDir = resolve(root, 'src/data/images/skills')
const socialDir = resolve(root, 'src/data/images/social')
mkdirSync(skillsDir, { recursive: true })
mkdirSync(socialDir, { recursive: true })

// id (file name) -> simple-icons slug, optional fill override for very dark brand colors
const icons = {
  python: ['python'],
  javascript: ['javascript'],
  html: ['html5'],
  css: ['css', '#8B5CF6'],
  react: ['react'],
  vite: ['vite'],
  flask: ['flask', '#EDEDED'],
  sqlalchemy: ['sqlalchemy'],
  postgresql: ['postgresql', '#6C9BD2'],
  sqlite: ['sqlite', '#4FA3D1'],
  scikitlearn: ['scikitlearn'],
  pandas: ['pandas', '#A78BFA'],
  gemini: ['googlegemini'],
  chartjs: ['chartdotjs'],
  git: ['git'],
  github: ['github', '#EDEDED'],
  render: ['render', '#EDEDED'],
  vercel: ['vercel', '#EDEDED'],
}

// Social logos go to src/data/images/social/ (linkedin.svg is hand-made: simple-icons has no LinkedIn)
const socialIcons = {
  github: ['github', '#EDEDED'],
}

const iconsDir = resolve(root, 'node_modules/simple-icons/icons')

const simpleIcons = await import('simple-icons')
const hexBySlug = Object.fromEntries(
  Object.values(simpleIcons)
    .filter((icon) => icon && typeof icon === 'object' && icon.slug)
    .map((icon) => [icon.slug, icon.hex]),
)

const jobs = [
  ...Object.entries(icons).map(([id, v]) => [skillsDir, id, v]),
  ...Object.entries(socialIcons).map(([id, v]) => [socialDir, id, v]),
]

for (const [outDir, id, [slug, override]] of jobs) {
  const svg = readFileSync(resolve(iconsDir, `${slug}.svg`), 'utf8')
  const fill = override ?? (hexBySlug[slug] ? `#${hexBySlug[slug]}` : '#EDEDED')
  const out = svg.replace('<svg ', `<svg width="256" height="256" fill="${fill}" `)
  writeFileSync(resolve(outDir, `${id}.svg`), out)
  console.log(`${id.padEnd(14)} ${fill}`)
}
