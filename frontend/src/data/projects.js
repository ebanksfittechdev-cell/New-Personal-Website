// Projects shown in the bento grid. `size`: 'large' | 'wide' | 'tall' | 'small'
// `tags` lists skill ids from skills.js. Screenshots live in images/projects/;
// optional `imageFocus` is a CSS object-position that picks which part of the image the card shows.
import invoice from './images/projects/invoice.webp'
import invoiceRebuild from './images/projects/invoice-rebuild.webp'
import pos from './images/projects/pos.webp'
import loan from './images/projects/loan.svg'
import realEstate from './images/projects/real-estate.svg'
import yallah from './images/projects/yallah.webp'

const github = (repo) => `https://github.com/ebanksfittechdev-cell/${repo}`

export const projects = [
  {
    id: 'invoice-reviewer',
    title: 'Agentic Invoice Reviewer',
    kind: 'Hackathon · Team',
    year: '2026',
    size: 'large',
    image: invoice,
    description:
      'Catches supplier overcharges for independent grocers. Gemini reads the invoice, code runs six checks (price, quantity, math, duplicates, promotions, deposits), an agent judges each mismatch, and the owner approves disputes in chat. I built the React frontend.',
    metric: '7th of 28 teams',
    tags: ['react', 'javascript', 'css', 'python', 'flask', 'sqlalchemy', 'sqlite', 'sql', 'gemini'],
    links: [{ label: 'GitHub', url: github('Agentic-Invoice-Reviewer') }],
  },
  {
    id: 'pos',
    title: 'Retail POS & Inventory',
    kind: 'Full stack',
    year: '2026',
    size: 'tall',
    image: pos,
    imageFocus: 'center',
    description:
      'A point-of-sale and inventory system with role-based access, a revenue dashboard, shipment orders, SKU lifecycle and a full audit log. Rate limiting and soft deletes protect the data.',
    metric: 'Deployed on Render',
    tags: ['python', 'flask', 'sqlalchemy', 'postgresql', 'sql', 'javascript', 'html', 'css', 'chartjs', 'render'],
    links: [{ label: 'GitHub', url: github('Retail-POS-System') }],
  },
  {
    id: 'loan-predictor',
    title: 'Bank Loan Predictor',
    kind: 'Machine learning',
    year: '2026',
    size: 'wide',
    image: loan,
    description:
      'Banks onboard, share an application link, and get a random-forest default-risk score for each applicant, explained with SHAP. Includes a review dashboard, analytics and an audit log.',
    metric: 'Random forest + SHAP',
    tags: ['react', 'python', 'flask', 'sqlalchemy', 'postgresql', 'sql', 'scikitlearn', 'pandas', 'vercel'],
    links: [{ label: 'GitHub', url: github('Bank-Loan-Predictor') }],
  },
  {
    id: 'invoice-rebuild',
    title: 'Invoice Reviewer 2.0',
    kind: 'Solo · In progress',
    year: '2026',
    size: 'small',
    image: invoiceRebuild,
    description: 'Rebuilding the hackathon project solo, end to end: agent, tools, uploads and UI.',
    metric: 'In progress',
    tags: ['react', 'python', 'flask', 'sqlite', 'gemini'],
    links: [{ label: 'GitHub', url: github('Better-Agentic-Invoice-Reviewer') }],
  },
  {
    id: 'real-estate',
    title: 'Real Estate Price Predictor',
    kind: 'Machine learning',
    year: '2026',
    size: 'small',
    image: realEstate,
    description: 'Predicts home prices from ten key features with a scikit-learn model and validated inputs.',
    metric: 'Live',
    tags: ['react', 'python', 'flask', 'sqlite', 'scikitlearn', 'pandas', 'vercel'],
    links: [
      { label: 'Live', url: 'https://real-estate-ml-predictor.vercel.app' },
      { label: 'GitHub', url: github('Real-Estate-ML-Predictor') },
    ],
  },
  {
    id: 'yallah',
    title: 'Yallah Express Menu',
    kind: 'Restaurant site',
    year: '2026',
    size: 'small',
    image: yallah,
    imageFocus: 'center',
    description: 'An animated menu site whose owner updates items and prices from a Google Sheet. No backend needed.',
    metric: 'Live',
    tags: ['react', 'vite', 'javascript', 'css', 'vercel'],
    links: [
      { label: 'Live', url: 'https://frontend-vert-nine-l0hu4jrg3m.vercel.app' },
      { label: 'GitHub', url: github('Yallah-Website') },
    ],
  },
]
