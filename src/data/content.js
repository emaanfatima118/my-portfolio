export const socials = {
  github: 'https://github.com/emaanfatima118',
  linkedin: 'https://www.linkedin.com/in/emaan-fatima-42723a311',
};

export const resumeUrl = '/EmaanFatima-CV.pdf';

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const heroStats = [
  { value: 20, suffix: '+', label: 'Repositories' },
  { value: 6, suffix: '+', label: 'Languages' },
  { value: null, display: '∞', label: 'Curiosity' },
];

export const interests = [
  { label: 'AI Research', hot: true },
  { label: 'Mobile Dev', hot: true },
  { label: 'Open Source', hot: false },
  { label: 'AI Agents', hot: false },
  { label: 'Web Scraping', hot: true },
  { label: 'Networks', hot: false },
  { label: 'System Design', hot: false },
  { label: 'C++ Games', hot: false },
  { label: 'Full-Stack', hot: true },
  { label: 'DevOps', hot: false },
];

export const quickFacts = [
  { icon: 'location', text: 'Islamabad, Pakistan' },
  { icon: 'graduation', text: 'Computer Science, FAST-NUCES' },
  { icon: 'briefcase', text: 'Software Engineer @ MCSquare' },
  { icon: 'globe', text: 'Open to opportunities' },
  { icon: 'sparkles', text: 'Loves elegant, purposeful code' },
];

export const aboutFeatures = [
  { icon: 'mobile', title: 'Mobile Apps', desc: 'Flutter & native Android experiences', accent: 'violet' },
  { icon: 'brain', title: 'Intelligent Systems', desc: 'Computer vision & LLM-powered pipelines', accent: 'magenta' },
  { icon: 'globe', title: 'Web Platforms', desc: 'Full-stack apps with FastAPI & React', accent: 'amber' },
  { icon: 'cpu', title: 'Low-Level Code', desc: 'Assembly games & systems programming', accent: 'blue' },
];

export const aboutStats = [
  { value: '6+', label: 'Languages' },
  { value: '20+', label: 'Repositories' },
  { value: '3', label: 'Capstone-grade builds' },
];

export const experience = [
  {
    role: 'Software Engineer',
    company: 'MCSquare',
    period: 'Aug 2026 — Present',
    current: true,
    desc: 'GitHub workflows and CI/CD pipelines, plus building and testing an AI voice-bot web app.',
    tags: ['CI/CD', 'GitHub Actions', 'AI Voice Bot'],
    accent: 'violet',
  },
  {
    role: 'Associate Software Engineer',
    company: 'RedCoast',
    period: 'Jun 2025 — Jul 2026',
    desc: 'Professional Flutter development — shipped an AI image-generation app with Flutter and Firebase, then moved onto a client web project doing mostly Next.js frontend.',
    tags: ['Flutter', 'Firebase', 'Next.js'],
    accent: 'magenta',
  },
  {
    role: 'Lab Intern',
    company: 'AIMs Lab',
    period: 'Dec 2024 — May 2025',
    desc: 'Web scraping with Selenium and BeautifulSoup, plus research on deepfake AI models and dataset collection.',
    tags: ['Selenium', 'Deepfake AI', 'Research'],
    accent: 'amber',
  },
  {
    role: 'Mobile Development Intern',
    company: 'Cyblytics Lab',
    period: 'Jul 2024 — Aug 2024',
    desc: 'Firebase backend work paired with a Java-based mobile frontend.',
    tags: ['Java', 'Firebase', 'Android'],
    accent: 'blue',
  },
  {
    role: 'Supply Chain Intern',
    company: 'PepsiCo',
    period: 'Jul 2024 — Aug 2024',
    desc: 'Data management workshops in MS Access and dashboards; product analysis and machinery categorization.',
    tags: ['MS Access', 'Data Analysis'],
    accent: 'violet',
  },
];

export const honors = [
  {
    icon: 'award',
    title: "Dean's List",
    desc: 'Semesters 4, 5, 7 & 8 — FAST-NUCES',
    accent: 'amber',
  },
  {
    icon: 'medal',
    title: 'Silver Medal',
    desc: '7th Semester — FAST-NUCES',
    accent: 'violet',
  },
];

export const stackCategories = [
  {
    icon: 'mobile-desktop',
    name: 'Mobile & Desktop',
    accent: 'violet',
    tools: ['Flutter', 'Dart', 'Android Studio', 'Java', '.NET', 'WinForms'],
  },
  {
    icon: 'languages',
    name: 'Languages',
    accent: 'blue',
    tools: ['Python', 'C++', 'C#', 'Java', 'Assembly', 'JavaScript'],
  },
  {
    icon: 'web-apis',
    name: 'Web & APIs',
    accent: 'amber',
    tools: ['HTML5', 'CSS3', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    icon: 'database',
    name: 'Data & Backend',
    accent: 'magenta',
    tools: ['SQL Server', 'MongoDB', 'Firebase', 'Web Scraping'],
  },
  {
    icon: 'devops',
    name: 'DevOps & Tools',
    accent: 'violet',
    tools: ['Docker', 'Kubernetes', 'GitHub', 'Linux', 'Jira', 'Trello'],
  },
  {
    icon: 'ai',
    name: 'AI & Research',
    accent: 'magenta',
    tools: ['YOLOv8', 'MediaPipe', 'Groq LLM', 'Deepfake AI', 'MPI/OpenMP'],
  },
  {
    icon: 'blockchain',
    name: 'Blockchain',
    accent: 'amber',
    tools: ['Solidity', 'Hardhat', 'MetaMask', 'Smart Contracts'],
  },
];

export const marqueeItems = [
  'Flutter', 'Python', 'Docker', 'FastAPI', 'Firebase', 'Kubernetes',
  'C++', 'React', 'YOLOv8', 'Solidity', 'MongoDB', 'MediaPipe',
];

export const projects = [
  {
    icon: 'graduation',
    name: 'ForeSyte',
    desc: 'My final-year capstone — AI exam invigilation that watches live camera feeds for cheating, flags violations in real time, and generates the report automatically.',
    tags: [
      { label: 'FastAPI' }, { label: 'YOLOv8' }, { label: 'MediaPipe' }, { label: 'Celery/Redis', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/Foresyte-backend',
    featured: true,
    accent: 'violet',
  },
  {
    icon: 'document',
    name: 'AI Resume Analyzer',
    desc: 'Upload a resume, get an instant ATS score. Compares against job descriptions, surfaces skill gaps, and writes improvement suggestions via a Groq-hosted LLM.',
    tags: [
      { label: 'FastAPI' }, { label: 'React' }, { label: 'MongoDB' }, { label: 'Groq LLM', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/ai-resume-analyzer',
    featured: true,
    accent: 'magenta',
  },
  {
    icon: 'mic',
    name: 'Voice to Poetry',
    desc: 'Speak into your mic and get a poem spoken back in real time — Deepgram transcribes it, an LLM writes the verse, ElevenLabs speaks it aloud.',
    tags: [
      { label: 'FastAPI' }, { label: 'Deepgram' }, { label: 'ElevenLabs' }, { label: 'Groq LLM', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/poem-voice-agent',
    video: '/videos/voice-to-poetry-demo.mp4',
    featured: true,
    accent: 'amber',
  },
  {
    icon: 'bell',
    name: 'SmartKnock',
    desc: 'A smart doorbell app bridging hardware and software — real-time notifications, Firebase backend, ESP32 integration.',
    tags: [
      { label: 'Java' }, { label: 'Firebase' }, { label: 'ESP32' }, { label: 'IoT', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/SmartKnock',
    accent: 'amber',
  },
  {
    icon: 'coins',
    name: 'Decentralized Crowdfunding DApp',
    desc: 'A blockchain crowdfunding platform with on-chain KYC, campaign management, and ETH contributions via MetaMask.',
    tags: [
      { label: 'Solidity' }, { label: 'Hardhat' }, { label: 'React' }, { label: 'MetaMask', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/Decentralized-CrowdFunding-DApp',
    accent: 'blue',
  },
  {
    icon: 'calendar',
    name: 'EventSync',
    desc: 'Full-stack event management with booking, auth, and real-time syncing — dockerized microservices for scale.',
    tags: [
      { label: 'Flask' }, { label: 'FastAPI' }, { label: 'Docker' }, { label: 'Kubernetes', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/CS4067-Assgt-EventBooking-i220869-Emaan-repo',
    accent: 'violet',
  },
  {
    icon: 'network',
    name: 'Parallel Influence Maximization',
    desc: 'A research implementation identifying influential users in social networks — graph analysis parallelized across MPI and OpenMP.',
    tags: [
      { label: 'C++' }, { label: 'MPI' }, { label: 'OpenMP' }, { label: 'METIS', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/Parallel-social-behavior-based-algorithm-for-identi-cation-of-in-uential-users-in-social-network',
    accent: 'magenta',
  },
  {
    icon: 'health',
    name: 'Hospital Network Sim',
    desc: 'An international hospital network in Cisco Packet Tracer — EIGRP routing, DHCP, and NAT across ICU, ER, and wards.',
    tags: [
      { label: 'Packet Tracer' }, { label: 'EIGRP' }, { label: 'Networking', hot: true },
    ],
    link: 'https://github.com/emaanfatima118/HospitalNetwork',
    accent: 'amber',
  },
  {
    icon: 'fitness',
    name: 'Flex Gym Trainer',
    desc: 'A desktop gym management system — memberships, trainer schedules, and billing on a clean .NET + SQL Server stack.',
    tags: [
      { label: '.NET' }, { label: 'C#' }, { label: 'Desktop App', hot: true },
    ],
    accent: 'blue',
  },
  {
    icon: 'game',
    name: 'PacMan in Assembly',
    desc: 'The classic arcade game rebuilt from scratch in x86 Assembly — low-level graphics, collisions, score tracking.',
    tags: [
      { label: 'Assembly x86' }, { label: 'Game Dev', hot: true },
    ],
    accent: 'violet',
  },
  {
    icon: 'puzzle',
    name: 'Tetris (C++ / SFML)',
    desc: 'Tetris built with C++ and SFML — real-time rendering, scoring, and all the classic mechanics from scratch.',
    tags: [
      { label: 'C++' }, { label: 'SFML' }, { label: 'Game Dev', hot: true },
    ],
    accent: 'magenta',
  },
];

export const snippets = [
  'const build = () => dream();',
  'flutter run --release',
  'git push origin main',
  'import tensorflow as tf',
  'SELECT * FROM ideas',
  'docker-compose up',
  '@override Widget build()',
  'async def scrape(url):',
  'ESP32.begin(wifi)',
  'class AI extends Human',
  'void onCreate(Bundle b)',
  'kubectl apply -f app.yaml',
  'deepfake.detect(frame)',
  'firebase.auth().signIn()',
];
