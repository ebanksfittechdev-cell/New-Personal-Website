// App is the only place where data, behavior and components meet.
// Data comes from ./data, behavior from ./hooks, and components only render props.
import { lazy, Suspense, useCallback } from 'react'
import { MotionConfig } from 'motion/react'

import { commands, experience, footer, hero, nav, profile, projects, sceneColors, sections, skillCategories, skills } from './data'

import { useActiveSection } from './hooks/useActiveSection.js'
import { useClipboard } from './hooks/useClipboard.js'
import { useDeviceTier } from './hooks/useDeviceTier.js'
import { useCommandPalette } from './hooks/useCommandPalette.js'
import { usePointer } from './hooks/usePointer.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import { useScrollLock, useSmoothScroll } from './hooks/useSmoothScroll.js'
import { useTheme } from './hooks/useTheme.js'
import { useTypewriter } from './hooks/useTypewriter.js'

import Footer from './components/layout/Footer.jsx'
import Nav from './components/layout/Nav.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Experience from './components/sections/Experience.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import CommandPalette from './components/ui/CommandPalette.jsx'
import Toast from './components/ui/Toast.jsx'

import SceneBoundary from './scenes/SceneBoundary.jsx'

// 3D scenes are split into their own chunk and load after the page is interactive
const CelestialScene = lazy(() => import('./scenes/CelestialScene.jsx'))
const SkillOrbit = lazy(() => import('./scenes/SkillOrbit.jsx'))

// ---------- derived data (static, computed once) ----------
const MAX_CARD_TAGS = 5

// how many projects use each skill → caption + bar on the skill tiles
const projectCount = {}
projects.forEach((p) => p.tags.forEach((id) => (projectCount[id] = (projectCount[id] ?? 0) + 1)))
const busiest = Math.max(1, ...Object.values(projectCount))

const skillsView = skills.map((s) => {
  const count = projectCount[s.id] ?? 0
  return {
    ...s,
    monogram: s.name.slice(0, 2).toUpperCase(),
    detail: s.note ?? (count ? `${count} ${count === 1 ? 'project' : 'projects'}` : 'Familiar with'),
    level: s.note ? 1 : count / busiest,
  }
})
const skillsById = Object.fromEntries(skillsView.map((s) => [s.id, s]))
const resolveSkills = (ids) => ids.map((id) => skillsById[id]).filter(Boolean)

const jobs = experience.map((job) => ({ ...job, tech: resolveSkills(job.tech) }))
const projectCards = projects.map((p) => {
  const tags = resolveSkills(p.tags)
  return { ...p, tags: tags.slice(0, MAX_CARD_TAGS), moreTags: Math.max(0, tags.length - MAX_CARD_TAGS) }
})
const categories = skillCategories.map((c) => ({ ...c, skills: skillsView.filter((s) => s.category === c.id) }))
const half = Math.ceil(skillsView.length / 2)
const marqueeTop = skillsView.slice(0, half)
const marqueeBottom = skillsView.slice(half)
const orbitSkills = skillsView.filter((s) => s.logo) // the 3D orbit needs a logo texture
const copyable = { email: { text: profile.email, label: 'Email' }, phone: { text: profile.phone, label: 'Phone number' } }
const sectionIds = ['top', ...nav.map((n) => n.id)]
const socialsById = Object.fromEntries(profile.socials.map((s) => [s.id, s]))
const year = new Date().getFullYear()

export default function App() {
  const reducedMotion = useReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const { activeId, visible, seen } = useActiveSection(sectionIds)
  const pointer = usePointer({ enabled: !reducedMotion })
  const typedRef = useTypewriter(hero.prompts, { enabled: !reducedMotion })
  const { copied, copy } = useClipboard()
  const { scrollTo, lenisRef } = useSmoothScroll({ enabled: !reducedMotion })

  const copyEmail = useCallback(() => copy(profile.email, 'Email'), [copy])

  const runCommand = useCallback(
    (command) => {
      switch (command.type) {
        case 'section':
          // wait one frame so the scroll lock is released before scrolling
          requestAnimationFrame(() => scrollTo(command.target))
          break
        case 'copy': {
          const item = copyable[command.target]
          if (item?.text) copy(item.text, item.label)
          break
        }
        case 'theme':
          toggleTheme()
          break
        case 'link': {
          const url = socialsById[command.target]?.url
          if (url) window.open(url, '_blank', 'noopener,noreferrer')
          break
        }
        default:
      }
    },
    [copy, toggleTheme, scrollTo],
  )

  const palette = useCommandPalette(commands, runCommand)
  useScrollLock(lenisRef, palette.open)

  const { tier, ready } = useDeviceTier()
  const show3D = tier !== 'none' && ready

  const colors = sceneColors[theme]
  const activeNav = activeId === 'top' ? null : activeId

  return (
    <MotionConfig reducedMotion="user">
      <Nav
        name={profile.name}
        avatar={profile.avatar}
        avatarFocus={profile.photoFocus}
        items={nav}
        activeId={activeNav}
        theme={theme}
        modKey={palette.modKey}
        onNavigate={scrollTo}
        onOpenPalette={palette.openPalette}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero
          name={profile.name}
          role={profile.role}
          headline={profile.headline}
          tagline={profile.tagline}
          availability={profile.availability}
          location={profile.location}
          promptPrefix={hero.promptPrefix}
          typedRef={typedRef}
          suggestions={hero.suggestions}
          modKey={palette.modKey}
          onOpenPalette={palette.openPalette}
          onNavigate={scrollTo}
          visual={
            show3D && (
              <SceneBoundary>
                <Suspense fallback={null}>
                  <CelestialScene
                    colors={colors}
                    pointer={pointer}
                    quality={tier}
                    active={visible.has('top')}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </SceneBoundary>
            )
          }
        />

        <Projects heading={sections.projects} projects={projectCards} />

        <Skills
          heading={sections.skills}
          categories={categories}
          marqueeTop={marqueeTop}
          marqueeBottom={marqueeBottom}
          visual={
            // mounted only once the visitor scrolls near it
            show3D && (seen.has('skills') || seen.has('projects')) ? (
              <SceneBoundary>
                <Suspense fallback={null}>
                  <SkillOrbit
                    skills={orbitSkills}
                    colors={colors}
                    pointer={pointer}
                    quality={tier}
                    active={visible.has('skills')}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </SceneBoundary>
            ) : null
          }
        />

        <Experience heading={sections.experience} jobs={jobs} />

        <About
          heading={sections.about}
          name={profile.name}
          role={profile.role}
          portrait={profile.portrait}
          portraitAlt={profile.portraitAlt}
          photoFocus={profile.photoFocus}
          bio={profile.bio}
          facts={profile.facts}
          stats={profile.stats}
          statsActive={seen.has('about')}
        />

        <Contact
          heading={sections.contact}
          email={profile.email}
          phone={profile.phone}
          copied={copied === 'Email'}
          availability={profile.availability}
          resumeUrl={profile.resumeUrl}
          socials={profile.socials}
          onCopyEmail={copyEmail}
        />
      </main>

      <Footer name={profile.name} year={year} note={footer.note} socials={profile.socials} />

      <CommandPalette
        open={palette.open}
        query={palette.query}
        groups={palette.groups}
        activeIndex={palette.activeIndex}
        empty={palette.empty}
        onQueryChange={palette.setQuery}
        onHover={palette.setActiveIndex}
        onSelect={palette.run}
        onClose={palette.closePalette}
      />

      <Toast show={Boolean(copied)} message={`${copied ?? 'Text'} copied to clipboard`} />
    </MotionConfig>
  )
}
