// Everything about you.
import photo from './images/profile/ethan.jpg'
import githubLogo from './images/social/github.svg'
import linkedinLogo from './images/social/linkedin.svg'

export const profile = {
  name: 'Ethan Adragna',
  firstName: 'Ethan',
  role: 'Software Developer',
  headline: 'I’m building agentic software for grocery retail.',
  tagline:
    'Four years on the grocery floor showed me where stores lose time and money. Now I build AI agents and full-stack tools that tackle it: invoice review, inventory, point of sale.',
  location: 'Sterling Heights, MI',
  availability: 'Open to software roles',
  email: 'ethanadragna415@gmail.com',
  phone: '586-346-0266',
  resumeUrl: '', // add a link to your résumé PDF to show the download tile
  avatar: photo,
  portrait: photo,
  portraitAlt: 'Portrait of Ethan Adragna',
  // Which part of the photo stays in frame when it's cropped (CSS object-position)
  photoFocus: '52% 35%',

  bio: [
    'I’ve worked grocery since 2022: dairy, frozen, pickup, the front end, and now the meat department at Sam’s Club. Every shift shows me another problem that software could solve.',
    'So I build that software. My focus is agentic applications for grocery retail: tools where code does the math, an AI agent judges what matters, and the store owner stays in control. My hackathon team placed 7th of 28 with an invoice reviewer that catches supplier overcharges.',
    'Before code, I grew fitness accounts to 40M+ views and sold my own online courses. That’s where I learned to build something people actually want. I’ve also been weightlifting for six years, which taught me that showing up every day beats any single big effort.',
  ],

  // Notion-style property rows on the About section
  facts: [
    { label: 'Based in', value: 'Sterling Heights, Michigan' },
    { label: 'Focus', value: 'Agentic applications for grocery retail' },
    { label: 'Currently', value: 'Meat department at Sam’s Club, building software on the side' },
    { label: 'Education', value: 'High school diploma, 2025 · GPA 3.5' },
  ],

  // Integer values animate up when the About section scrolls into view
  stats: [
    { value: 6, suffix: '', label: 'Projects built' },
    { value: 7, suffix: 'th / 28', label: 'Hackathon placement' },
    { value: 4, suffix: '+', label: 'Years in grocery retail' },
    { value: 4, suffix: '', label: 'Apps deployed' },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'ebanksfittechdev-cell',
      url: 'https://github.com/ebanksfittechdev-cell',
      logo: githubLogo,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/ethan-adragna',
      url: 'https://www.linkedin.com/in/ethan-adragna-204b09364/',
      logo: linkedinLogo,
    },
  ],
}
