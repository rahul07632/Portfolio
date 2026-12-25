export const PERSONAL_INFO = {
  name: 'Rahul Vishwakarma',
  initials: 'RV',
  role: 'Full-Stack Developer',
  tagline: '2025 Fresher · Full-Stack',
  email: 'rahulvishwakarma13211@gmail.com',
  phone: '+91 7879260763',
  phoneHref: 'tel:+917879260763',
  location: 'Katni, Madhya Pradesh, India',
  shortLocation: 'Katni, MP',
  github: 'https://github.com/rahul07632',
  linkedin: 'https://www.linkedin.com/in/rahulvishwakarma78/'
};

export const EMAILJS_CONFIG = {
  serviceId: 'service_g4pqz1w',
  templateId: 'template_1tlw63b',
  publicKey: 'oT_CuwLsQ7rDlQxLK',
  targetEmail: 'rahulvishwakarma13211@gmail.com'
};

export const SCENES = {
  dark: [
    { id: 'aurora', label: 'Aurora' },
    { id: 'helix', label: 'Helix' },
    { id: 'nebula', label: 'Nebula' }
  ],
  light: [
    { id: 'silkwave', label: 'Silk Wave' },
    { id: 'rings', label: 'Solar Rings' },
    { id: 'prism', label: 'Prism Cloud' }
  ]
};

export const PROJECTS = [
  {
    id: 'todo',
    index: '01',
    title: 'Todo Application',
    category: 'Task Management System',
    description:
      'Persistent browser task manager with dynamic DOM rendering, completion toggles, and LocalStorage state.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    url: 'https://todoo21.ccbp.tech/',
    accent: '#E85D3F',
    caseStudy: {
      problem:
        'Needed a fast, zero-backend daily task manager that survives page refreshes without losing task order or completion state.',
      approach:
        'Structured clean DOM creation helpers in vanilla JavaScript paired with a serialized JSON array in LocalStorage, keeping UI and persisted state strictly synchronized on every add, toggle, and delete action.',
      decisions: [
        'Client-side persistence using LocalStorage with safe JSON parsing',
        'Dynamic element creation & unique task IDs to avoid stale DOM bindings',
        'Explicit save/state synchronization so refreshes restore exact completion checks'
      ]
    }
  },
  {
    id: 'wiki',
    index: '02',
    title: 'Wikipedia Search Engine',
    category: 'Asynchronous REST App',
    description:
      'Real-time search interface querying Wikipedia endpoints via Fetch API with loading states and instant summaries.',
    tech: ['JavaScript', 'REST API', 'Fetch API'],
    url: 'https://wikipedia987.ccbp.tech/',
    accent: '#4F7CAC',
    caseStudy: {
      problem:
        'Users needed a distraction-free interface to query Wikipedia topics quickly with clear feedback while waiting on network responses.',
      approach:
        'Built an async Fetch API client triggered on Enter keypress, displaying a loading spinner while clearing stale results before rendering structured title, URL, and snippet cards.',
      decisions: [
        'Async request lifecycle with clear loading indicator toggle',
        'Clean DOM result rendering with clickable external source links',
        'Graceful handling of empty queries so unnecessary network calls are avoided'
      ]
    }
  },
  {
    id: 'countries',
    index: '03',
    title: 'Countries Population Explorer',
    category: 'Live Data Directory',
    description:
      'Searchable global directory fetching live country flags, names, and population metrics on keystrokes.',
    tech: ['JavaScript', 'Bootstrap', 'REST API'],
    url: 'https://population212.ccbp.tech/',
    accent: '#2A9D8F',
    caseStudy: {
      problem:
        'Browsing global country flags and population figures quickly requires instant client-side filtering without reloading on every keystroke.',
      approach:
        'Fetches the full country dataset once on load, caches it in memory, and applies case-insensitive substring matching on input events to re-render responsive Bootstrap cards instantly.',
      decisions: [
        'Single initial API fetch with in-memory filtering for instant keystroke speed',
        'Responsive Bootstrap card grid adapting cleanly from mobile to desktop',
        'Clean separation between fetch lifecycle and card rendering logic'
      ]
    }
  }
];

export const SKILLS = [
  { name: 'HTML5', group: 'Frontend', note: 'Semantic structure & accessible DOM' },
  { name: 'CSS3', group: 'Frontend', note: 'Grid, Flexbox & responsive motion' },
  { name: 'Bootstrap', group: 'Frontend', note: 'Rapid responsive component systems' },
  { name: 'JavaScript', group: 'Frontend', note: 'ES6+, async/await, Fetch & DOM' },
  { name: 'React.js', group: 'Frontend', note: 'Hooks, state & modular UI' },
  { name: 'Node.js', group: 'Backend', note: 'Event-driven server runtime' },
  { name: 'Express.js', group: 'Backend', note: 'RESTful routing & middleware' },
  { name: 'REST APIs', group: 'Backend', note: 'JSON contracts & API integration' },
  { name: 'Python', group: 'Backend', note: 'Problem solving & scripting' },
  { name: 'SQL / SQLite', group: 'Database', note: 'Relational schemas & queries' },
  { name: 'MongoDB', group: 'Database', note: 'Document modeling & CRUD' },
  { name: 'Git', group: 'Tools', note: 'Branching & version history' },
  { name: 'GitHub', group: 'Tools', note: 'Repositories & CI/CD workflows' },
  { name: 'VS Code', group: 'Tools', note: 'Primary development environment' }
];

export const NAV_ITEMS = [
  { id: 'hero', num: '00', label: 'Opening', to: '/', hint: '3D stage, intro & live status' },
  { id: 'identity', num: '01', label: 'Identity', to: '/identity', hint: 'B.Tech CSE · NxtWave CCBP 4.0' },
  { id: 'showcase', num: '02', label: 'Showcase', to: '/showcase', hint: 'Todo · Wikipedia · Countries Explorer' },
  { id: 'craft', num: '03', label: 'Stack', to: '/craft', hint: 'React, Node, Express, SQL, MongoDB' },
  { id: 'dispatch', num: '04', label: 'Contact', to: '/dispatch', hint: 'EmailJS live dispatch & quick copy' }
];

export const IDENTITY_DATA = {
  narrative: {
    badge: 'Fresher · Ready to Join Immediately',
    mainText:
      "I'm a 2025 Computer Science & Engineering Fresher from Shri Ram Institute of Science and Technology, Jabalpur, trained in Full-Stack Web Development at NxtWave CCBP 4.0 Academy.",
    subText:
      'I focus on writing clean, modular React components, building reliable Node.js & Express REST APIs, and crafting responsive interfaces that feel sharp and intentional.'
  },
  education: [
    {
      period: '2021 – 2025',
      title: 'B.Tech in Computer Science & Engineering',
      institution: 'Shri Ram Institute of Science and Technology, Jabalpur',
      description: 'Data Structures, Algorithms, DBMS, Operating Systems, and software engineering principles.'
    },
    {
      period: 'CERTIFICATION',
      title: 'Full-Stack Web Development (CCBP 4.0)',
      institution: 'NxtWave CCBP 4.0 Academy',
      description: 'Hands-on specialization in React.js, Node.js, Express.js, Python, SQLite, and MongoDB.'
    }
  ],
  principles: [
    {
      num: '01',
      title: 'Component Clarity',
      description: 'Modular React architecture with clean state flow and zero unnecessary complexity.'
    },
    {
      num: '02',
      title: 'Responsive First',
      description: 'Mobile-first layouts crafted with HTML5, CSS3, and Bootstrap that adapt cleanly to every screen.'
    },
    {
      num: '03',
      title: 'API-First Thinking',
      description: 'Structured RESTful endpoints, clean error states, and reliable database modeling.'
    }
  ]
};
