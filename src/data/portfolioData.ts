export interface FeaturedProject {
  id: string
  num: string
  title: string
  subtitle: string
  year: string
  status: string
  tech: string[]
  summary: string
  github: string
  demo?: string
  caseStudy: {
    overview: string
    problem: string
    approach: string
    architecture: string[]
    limitations: string
    future: string
  }
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'ghoul-archive',
    num: '01',
    title: 'GHOUL-ARCHIVE',
    subtitle: 'JAPANESE EDITORIAL // MOTION EXPERIENCE',
    year: '2026',
    status: 'PUBLISHED REPO',
    tech: ['TypeScript', 'React', 'Editorial Typography', 'Web Animations'],
    summary:
      'An interactive Tokyo Ghoul experience combining manga-inspired visual language, Japanese editorial graphic design, experimental typography, and cinematic web animations.',
    github: 'https://github.com/ashutoshpatraa/ghoul-archive',
    caseStudy: {
      overview:
        'Built to explore how printed Japanese manga layouts, stark ink-and-crimson contrast, and typographic layering translate into an interactive browser experience.',
      problem:
        'Most fan or tribute sites rely on generic dark grids and static image galleries that fail to capture the editorial tension of printed manga.',
      approach:
        'Structured the interface around high-contrast typographic spreads, asymmetric panel composition, and choreographed scroll-driven motion in TypeScript.',
      architecture: [
        'TypeScript component modules for editorial spreads and character panels',
        'Custom typographic hierarchy pairing condensed display headers with monospace metadata',
        'Animation choreography tuned for smooth 60fps transitions',
      ],
      limitations: 'Static showcase repository without a live deployment URL configured yet.',
      future: 'Expand interactive panel transitions and publish a dedicated GitHub Pages build.',
    },
  },
  {
    id: 'cipherframe',
    num: '02',
    title: 'CIPHERFRAME',
    subtitle: 'CLIENT-SIDE PNG STEGANOGRAPHY',
    year: '2025',
    status: 'PUBLISHED REPO',
    tech: ['TypeScript', 'HTML5 Canvas', 'Web Crypto', 'Client-Side'],
    summary:
      'Encrypt text and hide it invisibly inside a PNG image — running entirely inside the browser with zero server uploads.',
    github: 'https://github.com/ashutoshpatraa/CipherFrame',
    caseStudy: {
      overview:
        'A browser-native steganography tool that encrypts user messages and embeds the payload into PNG image pixel data locally.',
      problem:
        'Sharing sensitive notes over untrusted channels or third-party servers introduces privacy risks and server-side data exposure.',
      approach:
        'Used client-side TypeScript and Canvas pixel manipulation to encode encrypted payloads into lossless PNG channels without leaving the user’s device.',
      architecture: [
        'Browser-only encryption pipeline prior to pixel embedding',
        'Lossless PNG pixel-buffer read/write via HTML5 Canvas API',
        'Zero-backend static execution',
      ],
      limitations:
        'Lossy image re-compression (such as social media messaging apps) strips embedded pixel payloads; requires lossless PNG transfer.',
      future: 'Add capacity estimation indicators and optional passphrase strength feedback.',
    },
  },
  {
    id: 'focusplay',
    num: '03',
    title: 'FOCUSPLAY',
    subtitle: 'POMODORO & GAMIFIED STUDY SYSTEM',
    year: '2025',
    status: 'COMPLETED',
    tech: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
    summary:
      'A productivity application combining a Pomodoro timer with a points system to make long exam study sessions structured and engaging.',
    github: 'https://github.com/ashutoshpatraa/FocusPlay',
    caseStudy: {
      overview:
        'Built while preparing for school exams to turn repetitive study blocks into measurable, rewarding sessions.',
      problem:
        'Standard countdown timers feel monotonous during multi-hour exam preparation.',
      approach:
        'Paired structured Pomodoro intervals with a lightweight points-tracking loop so each completed focus block records tangible progress.',
      architecture: [
        'Session timer state machine for focus and break intervals',
        'Points accumulation logic tied to completed study cycles',
        'Clean web interface built with HTML, CSS, JavaScript, and Python tooling',
      ],
      limitations: 'Designed primarily for personal solo study workflows without cloud sync.',
      future: 'Add exportable session logs for weekly review.',
    },
  },
  {
    id: 'studylogix',
    num: '04',
    title: 'STUDYLOGIX',
    subtitle: 'DAILY STUDY TRACKER & SUBJECT NOTES',
    year: '2024',
    status: 'LIVE // COMPLETED',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    summary:
      'A web application for tracking daily study duration, running Pomodoro intervals, and organizing subject-wise notes.',
    github: 'https://github.com/ashutoshpatraa/StudyLogix',
    demo: 'https://studylogix.app/',
    caseStudy: {
      overview:
        'One of my first complete vanilla HTML, CSS, and JavaScript web applications, deployed live for everyday student use.',
      problem:
        'Switching between separate timer apps, spreadsheets, and note files fragmented my daily study routine.',
      approach:
        'Unified daily time logging, Pomodoro timing, and subject-scoped notes into a single lightweight static web app.',
      architecture: [
        'Vanilla JavaScript DOM state & local persistence',
        'Subject-wise note organization and timer controls',
        'Static deployment at studylogix.app',
      ],
      limitations: 'Data is stored locally in the browser rather than synced across devices.',
      future: 'Add JSON export/import for backing up study logs.',
    },
  },
  {
    id: 'fileninja',
    num: '05',
    title: 'FILENINJA',
    subtitle: 'AUTOMATED DIRECTORY ORGANIZER',
    year: '2024',
    status: 'COMPLETED',
    tech: ['Python', 'OS / Shutil', 'File Automation'],
    summary:
      'A Python automation utility that scans cluttered folders and sorts files into categorized directories by extension and file type.',
    github: 'https://github.com/ashutoshpatraa/FILENINJA',
    caseStudy: {
      overview:
        'A practical Python CLI script born out of needing to clean up a chaotic Downloads directory.',
      problem:
        'Manually sorting hundreds of mixed PDFs, images, archives, and installers wastes time.',
      approach:
        'Mapped common file extensions to target category folders and automated safe directory creation and file moves using Python’s standard library.',
      architecture: [
        'Extension-to-category lookup table',
        'Safe folder initialization and file-move pass',
        'Zero external Python package dependencies',
      ],
      limitations: 'Operates on file extensions rather than deep MIME-type inspection.',
      future: 'Add dry-run preview mode and custom rule configuration.',
    },
  },
]

export interface SkillGroup {
  num: string
  category: string
  statusLabel: string
  items: {
    name: string
    note: string
    stage: 'CORE' | 'LEARNING'
  }[]
}

export const TECHNICAL_INDEX: SkillGroup[] = [
  {
    num: '01',
    category: 'PROGRAMMING LANGUAGES',
    statusLabel: 'SYNTAX & LOGIC',
    items: [
      { name: 'Python', note: 'Automation scripts, CLI utilities, Pygame & Flask basics', stage: 'CORE' },
      { name: 'JavaScript', note: 'DOM manipulation, browser APIs, interactive web apps', stage: 'CORE' },
      { name: 'HTML5 / CSS3', note: 'Semantic markup, responsive layouts, custom editorial CSS', stage: 'CORE' },
      { name: 'TypeScript', note: 'Static typing in React & Vite web projects', stage: 'LEARNING' },
      { name: 'C', note: 'Foundational systems & memory concepts (100-days-of-code)', stage: 'LEARNING' },
      { name: 'Lua', note: 'Early game scripting & event-loop foundations', stage: 'CORE' },
    ],
  },
  {
    num: '02',
    category: 'WEB & FRAMEWORKS',
    statusLabel: 'FRONTEND & DATA',
    items: [
      { name: 'React', note: 'Component-driven UIs & state hooks', stage: 'LEARNING' },
      { name: 'Tailwind CSS', note: 'Utility-first layout & responsive design systems', stage: 'CORE' },
      { name: 'Vite', note: 'Fast static bundling for GitHub Pages', stage: 'CORE' },
      { name: 'GSAP / ScrollTrigger', note: 'Choreographed editorial motion & scroll timelines', stage: 'LEARNING' },
      { name: 'Node.js / Flask / MySQL', note: 'Introductory backend & relational database experiments', stage: 'LEARNING' },
    ],
  },
  {
    num: '03',
    category: 'SYSTEMS & DEVELOPER TOOLS',
    statusLabel: 'WORKFLOW',
    items: [
      { name: 'Git & GitHub', note: 'Version control, branching, GitHub Pages & Actions', stage: 'CORE' },
      { name: 'VS Code', note: 'Primary daily development environment', stage: 'CORE' },
      { name: 'Linux', note: 'Command line navigation & shell fundamentals', stage: 'LEARNING' },
      { name: 'Figma & Blender', note: 'UI layout exploration and 3D modeling experiments', stage: 'LEARNING' },
    ],
  },
]

export interface ArchiveRepo {
  name: string
  language: string
  description: string
  url: string
  status: string
}

export const STATIC_ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    name: 'ghoul-archive',
    language: 'TypeScript',
    description: 'Tokyo Ghoul editorial & manga-inspired web experience.',
    url: 'https://github.com/ashutoshpatraa/ghoul-archive',
    status: 'ACTIVE',
  },
  {
    name: 'CipherFrame',
    language: 'TypeScript',
    description: 'Client-side encrypted text steganography inside PNG images.',
    url: 'https://github.com/ashutoshpatraa/CipherFrame',
    status: 'PUBLIC',
  },
  {
    name: 'StudyLogix',
    language: 'HTML / JS',
    description: 'Daily study tracker, Pomodoro timer, and subject notes.',
    url: 'https://github.com/ashutoshpatraa/StudyLogix',
    status: 'LIVE',
  },
  {
    name: 'FocusPlay',
    language: 'Python / JS',
    description: 'Gamified Pomodoro study timer and points system.',
    url: 'https://github.com/ashutoshpatraa/FocusPlay',
    status: 'PUBLIC',
  },
  {
    name: 'FILENINJA',
    language: 'Python',
    description: 'Automated folder sorting utility by file type.',
    url: 'https://github.com/ashutoshpatraa/FILENINJA',
    status: 'PUBLIC',
  },
  {
    name: 'GradeMate',
    language: 'Python / Web',
    description: 'Student CGPA and grade calculator.',
    url: 'https://github.com/ashutoshpatraa/GradeMate',
    status: 'PUBLIC',
  },
  {
    name: 'paimons-codex',
    language: 'HTML / JS',
    description: 'Genshin Impact character & element index via public API.',
    url: 'https://github.com/ashutoshpatraa/paimons-codex',
    status: 'PUBLIC',
  },
  {
    name: '100-days-of-code-of-C',
    language: 'C',
    description: 'Daily C programming exercises and fundamentals.',
    url: 'https://github.com/ashutoshpatraa/100-days-of-code-of-C',
    status: 'ARCHIVE',
  },
  {
    name: 'Batch10_Team12_MemPredictC',
    language: 'C',
    description: 'Team C project exploring memory prediction.',
    url: 'https://github.com/ashutoshpatraa/Batch10_Team12_MemPredictC',
    status: 'PUBLIC',
  },
  {
    name: 'AuraPlayer',
    language: 'JavaScript',
    description: 'Spotify lyrics visualizer experiment.',
    url: 'https://github.com/ashutoshpatraa/AuraPlayer',
    status: 'ARCHIVE',
  },
]

export const JOURNEY_STEPS = [
  {
    year: '2020',
    title: 'Lua & Game Loops',
    detail: 'Started scripting in Lua for Roblox — first encounter with events, functions, and logic.',
  },
  {
    year: '2021',
    title: 'Python & CLI Tools',
    detail: 'Built Pygame prototypes, small automation scripts, and made my first GitHub commits.',
  },
  {
    year: '2022–23',
    title: 'The Open Web',
    detail: 'Learned HTML, CSS, JavaScript, and shipped early web projects to GitHub Pages.',
  },
  {
    year: '2024–25',
    title: 'Shipping Real Tools',
    detail: 'Built StudyLogix, FileNinja, FocusPlay, GradeMate, and CipherFrame while finishing school.',
  },
  {
    year: '2026+',
    title: 'CS University & Beyond',
    detail: 'Computer Science undergraduate journey — focusing on TypeScript, React, systems, and editorial web craft.',
  },
]
