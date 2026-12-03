export const NAV_ITEMS = [
  { id: 'hero', label: 'The Royal Archive', shortLabel: 'Archive', folio: 'I' },
  { id: 'about', label: 'My Story', shortLabel: 'Story', folio: 'II' },
  { id: 'arsenal', label: 'Arsenal', shortLabel: 'Arsenal', folio: 'III' },
  { id: 'creations', label: 'Creations', shortLabel: 'Creations', folio: 'IV' },
  { id: 'chronicles', label: 'Chronicles', shortLabel: 'Chronicles', folio: 'V' },
  { id: 'contact', label: 'Summon Me', shortLabel: 'Summon', folio: 'VI' },
];

export const HERO_DATA = {
  decreeNumber: 'ROYAL DECREE NO. MMXXVI • ARCHIVE OF CRAFT',
  title: 'SURIYA',
  subtitle: 'FUTURE-FOCUSED DEVELOPER',
  description:
    'Building meaningful digital experiences through creativity, technology, and innovation.',
  sealTitle: 'SURIYA • FDE',
  sealSubtitle: 'ANNO MMXXVI',
  portraitSrc: '/images/suriya-portrait.jpg?v=3',
  portraitCaption: 'Scribe & Architect of Modern Systems',
};

export const STORY_CHAPTERS = [
  {
    id: 'introduction',
    folio: 'Chapter I',
    title: 'The Introduction',
    dropCap: 'I',
    content:
      'I am Suriya, a Future-Focused Developer (FDE) who treats software engineering as both an exact discipline and an enduring art form. Where others see mere interfaces and endpoints, I see living manuscripts—systems designed to carry human intent with grace, speed, and clarity.',
    sigil: 'Identity & Ethos',
  },
  {
    id: 'interests',
    folio: 'Chapter II',
    title: 'Interests in Technology',
    dropCap: 'M',
    content:
      'My curiosity gravitates toward interactive web architectures, kinetic typography, real-time civic systems, and applied intelligence. I am captivated by the threshold where tactile editorial design meets resilient engineering—turning complex workflows into intuitive, unforgettable digital rituals.',
    sigil: 'Frontiers of Craft',
  },
  {
    id: 'journey',
    folio: 'Chapter III',
    title: 'The Learning Journey',
    dropCap: 'E',
    content:
      'Every line of code in my archive was forged through relentless building, dissecting real-world problems, and iterating beyond the obvious solution. From full-stack transit systems and community platforms to motion-driven web interfaces, each challenge sharpened my mastery of modern JavaScript, React ecosystems, and backend orchestration.',
    sigil: 'Forged in Practice',
  },
  {
    id: 'vision',
    folio: 'Chapter IV',
    title: 'Vision as an FDE',
    dropCap: 'T',
    content:
      'To be a Future-Focused Developer is to engineer not only for today’s browser, but for tomorrow’s standard of human-computer harmony. My mission is to build software that uplifts communities, respects craft down to the sub-pixel, and endures like an illuminated decree carved in gold.',
    sigil: 'The Sovereign Horizon',
  },
];

export const ARSENAL_CATEGORIES = [
  {
    id: 'all',
    label: 'Complete Armory',
  },
  {
    id: 'frontend',
    label: 'Frontend & Motion',
  },
  {
    id: 'backend',
    label: 'Systems & Data',
  },
  {
    id: 'craft',
    label: 'Architecture & Craft',
  },
];

export const SKILLS_DATA = [
  {
    name: 'React.js & Modern UI',
    category: 'frontend',
    rank: 'Grandmaster',
    mastery: 95,
    ornament: 'Crown',
    description: 'Component-driven architectures, custom hooks, state orchestration, and accessible interfaces.',
  },
  {
    name: 'GSAP & Framer Motion',
    category: 'frontend',
    rank: 'Artisan',
    mastery: 92,
    ornament: 'Sparkles',
    description: 'ScrollTrigger choreography, layout transitions, 3D tilt physics, and 60fps micro-interactions.',
  },
  {
    name: 'Tailwind CSS & Design Systems',
    category: 'frontend',
    rank: 'Grandmaster',
    mastery: 96,
    ornament: 'Compass',
    description: 'Luxury editorial typography, custom design tokens, responsive grids, and tactile visual polish.',
  },
  {
    name: 'JavaScript (ES2025+) & TypeScript',
    category: 'frontend',
    rank: 'Master',
    mastery: 93,
    ornament: 'Feather',
    description: 'Asynchronous patterns, browser APIs, performance profiling, and type-safe application logic.',
  },
  {
    name: 'Node.js & RESTful APIs',
    category: 'backend',
    rank: 'Master',
    mastery: 88,
    ornament: 'Server',
    description: 'Scalable service endpoints, authentication flows, route validation, and modular backend design.',
  },
  {
    name: 'Databases & Persistence',
    category: 'backend',
    rank: 'Adept',
    mastery: 85,
    ornament: 'Database',
    description: 'Relational & document data modeling, query optimization, and transactional integrity.',
  },
  {
    name: 'Real-Time & Civic Logic',
    category: 'backend',
    rank: 'Master',
    mastery: 89,
    ornament: 'Cpu',
    description: 'QR ticketing pipelines, fare & seat state machines, and community connectivity workflows.',
  },
  {
    name: 'System Architecture & Git',
    category: 'craft',
    rank: 'Master',
    mastery: 91,
    ornament: 'Shield',
    description: 'Clean modular repositories, Vite bundling, performance budgets, and disciplined version control.',
  },
  {
    name: 'UI/UX & Editorial Direction',
    category: 'craft',
    rank: 'Grandmaster',
    mastery: 94,
    ornament: 'Gem',
    description: 'Visual hierarchy, narrative pacing, bespoke SVG ornamentation, and human-centered ergonomics.',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'villbridge',
    folio: 'Creation I',
    title: 'VillBridge',
    subtitle: 'Community & Rural Digital Bridge Platform',
    image: '/images/villbridge.jpg',
    shortDescription:
      'A unified digital bridge connecting village communities with local services, civic resources, marketplace access, and essential communications.',
    fullDescription:
      'VillBridge was architected to close the digital divide for rural ecosystems. It replaces fragmented word-of-mouth processes with an accessible, resilient hub where residents, artisans, and local administrators can discover services, coordinate requests, and share verified community updates.',
    techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'REST API', 'MongoDB'],
    highlights: [
      'Low-bandwidth-friendly interface crafted for clarity across mobile and desktop screens',
      'Modular service directory linking local producers, civic announcements, and support channels',
      'Role-aware workflows enabling community leaders to verify and publish updates swiftly',
    ],
    impact: 'Designed for inclusive community access and streamlined local coordination.',
    githubUrl: 'https://github.com/suriyaprabha33-byte',
    hasGithub: true,
    year: '2025',
  },
  {
    id: 'personal-portfolio',
    folio: 'Creation II',
    title: 'Personal Portfolio',
    subtitle: 'Royal Decree — Living Illuminated Manuscript',
    image: '/images/royal-decree.jpg',
    shortDescription:
      'An editorial portfolio inspired by ancient royal decrees and medieval manuscripts, pairing Blackletter typography with GSAP and Framer Motion.',
    fullDescription:
      'Rejection of generic developer templates led to Royal Decree: a bespoke interactive archive where every section unfolds like a folio of an ancient king’s manuscript. Built with a custom gold-and-obsidian palette, interactive wax-seal opening ritual, 3D gilded card physics, and scroll-choreographed reveals.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    highlights: [
      'Cinematic wax-seal unsealing reveal and custom desktop royal nib cursor',
      'GPU-accelerated 3D perspective card tilt with metallic specular shimmer',
      'Ambient floating gold-leaf particle canvas with reduced-motion accessibility',
    ],
    impact: 'Transforms personal storytelling into an unforgettable luxury editorial experience.',
    githubUrl: 'https://github.com/suriyaprabha33-byte',
    hasGithub: true,
    year: '2026',
  },
  {
    id: 'smart-bus-ticketing',
    folio: 'Creation III',
    title: 'Smart Bus Ticketing System',
    subtitle: 'Intelligent Transit & Digital Pass Engine',
    image: '/images/smart-bus.jpg',
    shortDescription:
      'A modern transit ticketing platform streamlining route selection, dynamic fare calculation, digital seat allocation, and instant pass validation.',
    fullDescription:
      'Engineered to modernize daily public transit, the Smart Bus Ticketing System eliminates paper queues and manual fare friction. Commuters can browse routes, reserve seats, generate verifiable digital passes, and experience rapid boarding verification with clean operational clarity.',
    techStack: ['React.js', 'JavaScript', 'Node.js', 'Express', 'QR Validation'],
    highlights: [
      'Real-time seat availability and stage-based fare calculation engine',
      'Instant digital pass generation with cryptographic/QR verification states',
      'Responsive commuter & conductor views optimized for fast mobile interaction',
    ],
    impact: 'Reduces boarding bottlenecks while bringing transparent digital tracking to transit.',
    githubUrl: 'https://github.com/suriyaprabha33-byte',
    hasGithub: true,
    year: '2025',
  },
];

export const CHRONICLES_DATA = [
  {
    id: 'fde-era',
    era: '2025 — PRESENT',
    title: 'Future-Focused Developer (FDE)',
    realm: 'Independent Craft & Product Engineering',
    description:
      'Architecting expressive web applications, interactive digital products, and scalable full-stack platforms with an uncompromising eye for motion, typography, and real-world usability.',
    achievements: [
      'Designed and built bespoke React + GSAP + Framer Motion digital experiences',
      'Focused on bridging aesthetic editorial craft with production-grade code architecture',
    ],
  },
  {
    id: 'civic-systems',
    era: '2024 — 2025',
    title: 'Civic & Transit Systems Builder',
    realm: 'VillBridge & Smart Bus Ticketing Initiatives',
    description:
      'Led end-to-end conception, UI/UX design, and implementation of community-first software tackling rural connectivity and intelligent public transportation.',
    achievements: [
      'Architected VillBridge to unify local village services and community communication',
      'Built Smart Bus Ticketing workflows for digital pass issuance and route management',
    ],
  },
  {
    id: 'foundation',
    era: '2023 — 2024',
    title: 'Foundations of the Craft',
    realm: 'Full-Stack Web & Algorithmic Problem Solving',
    description:
      'Immersed deeply in core computer science principles, modern JavaScript internals, responsive layout engineering, and clean API design—laying the bedrock of my technical arsenal.',
    achievements: [
      'Mastered component composition, asynchronous data flows, and semantic HTML/CSS',
      'Cultivated a signature design sensibility rooted in clarity, contrast, and rhythm',
    ],
  },
];

export const CONTACT_INFO = {
  email: 'suriyaprabha33@gmail.com',
  github: 'https://github.com/suriyaprabha33-byte',
  githubHandle: '@suriyaprabha33-byte',
  location: 'Available Globally • Remote & Collaborative Missions',
};
