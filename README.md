# Ethan Adragna — Personal Website

My personal site: who I am, what I've built, and how to reach me. I'm a developer building agentic software for grocery retail, after four years working in grocery stores.

**Live site: [ethan-adragna.vercel.app](https://ethan-adragna.vercel.app)**

[![Hero section of the site](docs/preview.png)](https://ethan-adragna.vercel.app)

**Stack:** React 19 · Vite · Motion · Three.js (React Three Fiber + drei) · Lenis · CSS Modules

## Running it locally

You need Node.js 20 or later.

```bash
cd frontend
npm install
npm run dev
```

The site runs at http://localhost:5173.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production into `frontend/dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |
| `npm run icons` | Copy skill and social logos from simple-icons into `src/data/images/` |

## How it's organized

The code is split so that **content, behavior and rendering never mix**:

```
frontend/src/
  data/        all content: profile, experience, projects, skills, site copy, images
  hooks/       all behavior: theme, smooth scroll, ⌘K menu, active section, pointer, clipboard, device tier
  components/  pure rendering: props in, JSX out (no state, no effects, no data imports)
    layout/      Nav, Footer, Section, Container
    sections/    Hero, Projects, Skills, Experience, About, Contact
    ui/          Button, Badge, GlowCard, SkillTile, CommandPalette, PromptBar, …
  scenes/      3D scenes (CelestialScene, SkillOrbit) and the SceneBoundary error guard
  motion/      shared animation presets
  styles/      design tokens (dark and light themes) and global styles
  App.jsx      the only place where data, hooks and components meet
```

`App.jsx` imports the data from `data/`, calls the hooks, joins related data (for example, turning a project's `tags: ['react']` into the full React skill with its logo and color), and passes everything down as props. Each component has a co-located `.module.css` file.

The one exception is `scenes/`: Three.js needs a per-frame hook to animate, so those files use hooks. They still get all their content (colors, skills, pointer position) through props.

## Updating content

Everything on the page comes from `frontend/src/data/`. To change the site, edit only these files:

| File | What it holds |
|------|---------------|
| `profile.js` | Name, headline, bio, contact details, stats, About facts, socials, photo |
| `experience.js` | Work history |
| `projects.js` | Projects shown in the bento grid (size, image, tags, links) |
| `skills.js` | Skills and their categories |
| `site.js` | Navigation, section headings, hero prompts, ⌘K commands, 3D colors |
| `images/` | Profile photo, project screenshots, skill and social logos |

**To add a skill:** add it to the `icons` list in `frontend/scripts/copy-skill-icons.mjs`, run `npm run icons`, then add an entry to `skills.js`. A skill without a logo shows a monogram instead. The "used in N projects" count on each skill tile is worked out from the project tags in `projects.js`.

## Performance

The 3D is extra polish, so it's built never to slow down or break the page:

- **Loads last.** The 3D code is a separate chunk that loads only after the page has painted and the browser is idle, then fades in. The skills scene loads only when you scroll near it.
- **Adapts to the device.**
  - Phones and low-memory devices get fewer stars and a lower resolution.
  - Devices without WebGL, or with data saver on, get no 3D at all.
  - If the frame rate drops, the hero scene lowers its own resolution.
- **Can't crash the page.** If a scene fails, an error boundary removes just that scene.
- **Does no wasted work.**
  - Scenes stop animating when they're off-screen.
  - Pointer tracking and the typing effect write straight to the DOM instead of re-rendering React.
- **Respects reduced motion.** With the OS reduced-motion setting on, the 3D is static, smooth scrolling is off and reveals are instant.
