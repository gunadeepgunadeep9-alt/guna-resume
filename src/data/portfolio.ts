export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  location: string;
  specialization?: string;
  status: string;
  index: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  icon: 'code' | 'globe' | 'database' | 'wrench' | 'cpu';
  skills: {
    name: string;
    context: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & IoT' | 'Web Applications' | 'Software & UI';
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  verifiedHighlights: string[];
  technologies: string[];
  githubUrl: string;
  githubLabel?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveDemoUrl?: string;
  liveDemoLabel?: string;
}

export type AchievementCategory =
  | 'Academic'
  | 'Certifications'
  | 'Hackathons'
  | 'Competitions'
  | 'Workshops'
  | 'Events'
  | 'Projects';

export interface AchievementEntry {
  id: string;
  title: string;
  organization: string;
  category: AchievementCategory;
  date: string;
  description: string;
  credentialUrl?: string;
}

export const PERSONAL_INFO = {
  name: 'E T Gunadeep',
  brandMark: 'ET GUNADEEP',
  initials: 'ET',
  shortTitle: 'B.Tech AIML Student | Aspiring AI Engineer | Developer',
  fullTitle: 'B.Tech AIML Student | Aspiring AI Engineer | Web Developer',
  heroIntro:
    'Passionate about Artificial Intelligence, Machine Learning, and building innovative technology solutions.',
  tagline: 'Building Intelligent Solutions Through Technology.',
  footerQuote: 'Passionate about AI, technology, and building innovative solutions.',
  phone: '8639299339',
  phoneDisplay: '+91 8639299339',
  email: 'gunadeeph9@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  university: 'REVA University, Bengaluru',
  github: 'https://github.com/gunadeepgunadeep9-alt',
  linkedin: 'https://www.linkedin.com/in/et-gunadeep-aa43',
  resumePath: '/ET_Gunadeep_Resume.pdf',
  resumeFileName: 'ET_Gunadeep_Resume.pdf',
  profilePhotoPath: '/images/gunadeep-profile.webp',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  "Hello! I'm E T Gunadeep, a passionate B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.",
  'I am interested in Artificial Intelligence, Machine Learning, Web Development, and Software Development.',
  'I enjoy learning new technologies, solving programming problems, and developing practical projects that solve real-world problems.',
  'I continuously improve my technical knowledge through academic learning, hands-on projects, and practical development.',
  'My goal is to become a skilled AI engineer and develop innovative technology solutions.',
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech',
    index: '01',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    specialization: 'Artificial Intelligence and Machine Learning (AIML)',
    status: 'Currently Pursuing',
  },
  {
    id: 'intermediate',
    index: '02',
    level: 'Pre-University',
    degree: 'Intermediate',
    institution: 'Narayana College',
    location: 'Hindupur, Andhra Pradesh',
    status: 'Completed',
  },
  {
    id: 'tenth',
    index: '03',
    level: 'Secondary Education',
    degree: '10th Standard',
    institution: 'Panchajanya School',
    location: 'Hindupur, Andhra Pradesh',
    status: 'Completed',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core algorithmic problem-solving, systems fundamentals, and scripting.',
    icon: 'code',
    skills: [
      { name: 'Python', context: 'AI/ML foundations & general programming' },
      { name: 'C Programming', context: 'Structured programming & coursework projects' },
      { name: 'JavaScript', context: 'Interactive browser logic & web apps' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    summary: 'Responsive user interfaces, multi-page routing, and component architecture.',
    icon: 'globe',
    skills: [
      { name: 'HTML', context: 'Semantic document structure & accessibility' },
      { name: 'CSS', context: 'Responsive grid layouts & modern styling' },
      { name: 'JavaScript', context: 'State management & DOM interactivity' },
      { name: 'React.js', context: 'Reusable components & SPA routing' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Relational schema design, SQL querying, and cloud-backed data storage.',
    icon: 'database',
    skills: [
      { name: 'SQL', context: 'Structured queries & relational modeling' },
      { name: 'MySQL', context: 'Relational database fundamentals' },
      { name: 'Supabase', context: 'PostgreSQL backend used in AquaSense AI & Campus Facility Finder' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    summary: 'Version control, local development workflow, and continuous web deployment.',
    icon: 'wrench',
    skills: [
      { name: 'Git', context: 'Branching, commits & version history' },
      { name: 'GitHub', context: 'Repository hosting & project collaboration' },
      { name: 'VS Code', context: 'Primary code editor & debugging environment' },
      { name: 'Vercel', context: 'Static & React web application hosting' },
    ],
  },
  {
    id: 'ai-tech',
    title: 'AI & Technology',
    summary: 'Academic specialization in intelligent systems and connected sensor platforms.',
    icon: 'cpu',
    skills: [
      { name: 'Artificial Intelligence', context: 'B.Tech AIML specialization & applied analysis' },
      { name: 'Machine Learning', context: 'Core academic focus & intelligent workflows' },
      { name: 'Internet of Things (IoT)', context: 'Sensor-driven water quality monitoring architecture' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquasense-ai',
    title: 'AquaSense AI',
    subtitle: 'AI and IoT-Based Smart Water Quality Monitoring System',
    category: 'AI & IoT',
    featured: true,
    image: '/src/assets/images/project_aquasense_ai_1796874794923.jpg',
    imageAlt: 'Precision smart water quality sensor probes immersed in illuminated laboratory water cylinder',
    summary:
      'A smart water quality monitoring project designed to monitor important water parameters such as pH, turbidity, temperature, and TDS with intelligent analysis, water quality alerts, and data visualization.',
    verifiedHighlights: [
      'Monitors key water quality parameters including pH, turbidity, temperature, and TDS levels.',
      'Combines intelligent water quality analysis with threshold alerts and interactive Recharts visualization.',
      'Backed by Supabase PostgreSQL data persistence and jsPDF reporting support.',
      'Iteratively developed across multiple GitHub repositories (aquasense-ai3 and aquasense-ai).',
    ],
    technologies: ['React.js', 'TypeScript', 'Supabase', 'SQL', 'AI & IoT'],
    githubUrl: 'https://github.com/gunadeepgunadeep9-alt/aquasense-ai3',
    githubLabel: 'View Source Code',
    secondaryGithubUrl: 'https://github.com/gunadeepgunadeep9-alt/aquasense-ai',
    secondaryGithubLabel: 'Earlier Repo',
  },
  {
    id: 'campus-facility-finder',
    title: 'Campus Facility Finder',
    subtitle: 'Smart Campus Navigation & Facility Discovery Platform',
    category: 'Web Applications',
    featured: true,
    image: '/src/assets/images/project_campus_facility_finder_1796875813004.jpg',
    imageAlt: 'Modern illuminated university campus building and glass skywalk at blue hour twilight',
    summary:
      'A smart campus navigation web application built to help students, faculty, and visitors locate campus buildings, facilities, classrooms, and laboratories using interactive maps, search, and routing.',
    verifiedHighlights: [
      'Interactive Leaflet campus maps with facility search, buildings directory, building details, and walking directions.',
      'Role-aware Student, Faculty, and Campus Admin workspaces powered by Supabase and React Router.',
      'Supports saved favourites, campus announcements, QR location links, feedback submission, and reporting.',
      'Deployed live on Vercel for public campus discovery.',
    ],
    technologies: ['React.js', 'TypeScript', 'Supabase', 'Leaflet', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/Sharan57-hub/Campus-Facility-Finder',
    githubLabel: 'View Source Code',
    liveDemoUrl: 'https://campus-facility-finder-alpha.vercel.app/',
    liveDemoLabel: 'View Live Demo',
  },
  {
    id: 'study-desk',
    title: 'Study Desk',
    subtitle: 'College Study Planner Web Application',
    category: 'Web Applications',
    image: '/src/assets/images/project_study_desk_1796874975478.jpg',
    imageAlt: 'Organized college student desk at night with laptop, notebook, and cool architectural lighting',
    summary:
      'A responsive study planner built for college students to organize study tasks, assignments, and exam preparation with live completion tracking.',
    verifiedHighlights: [
      'Full task creation, editing, deletion, and browser localStorage persistence.',
      'Filters tasks by status (All, Pending, Completed), academic subject, and instant search.',
      'Supports High, Medium, and Low priority levels, deadline sorting, and toggleable card or table views.',
      'Tracks total, completed, and pending task counts alongside live completion rate statistics.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vite'],
    githubUrl: 'https://github.com/gunadeepgunadeep9-alt/study-desk',
    githubLabel: 'View Source Code',
  },
  {
    id: 'restaurant-booking',
    title: 'Restaurant Booking System',
    subtitle: 'Multi-Page Dining Discovery & Table Reservation App',
    category: 'Web Applications',
    image: '/src/assets/images/project_restaurant_booking_1796874972933.jpg',
    imageAlt: 'Modern restaurant table set at dusk overlooking city skyline',
    summary:
      'A web-based restaurant booking application designed to provide users with restaurant browsing, table booking, booking history, and an interactive user interface.',
    verifiedHighlights: [
      'Multi-page React Router navigation across Home, Restaurants, Booking, and History pages.',
      'Clean restaurant browsing interface connected to a dedicated table booking flow.',
      'Booking history view allowing diners to track and review their table reservations.',
    ],
    technologies: ['React.js', 'JavaScript', 'CSS', 'Vite'],
    githubUrl: 'https://github.com/gunadeepgunadeep9-alt/restaurant-booking',
    githubLabel: 'View Source Code',
  },
  {
    id: 'development-projects',
    title: 'Development Projects',
    subtitle: 'Portfolio Architecture, C Programming & Web Builds',
    category: 'Software & UI',
    image: '/src/assets/images/project_dev_engineering_1796874797978.jpg',
    imageAlt: 'Minimalist dark anodized geometric silicon structure refracting blue and cyan light',
    summary:
      'A collection of development and programming work demonstrating software engineering fundamentals, responsive React UI architecture, and modern deployment workflows.',
    verifiedHighlights: [
      'Modular React + TypeScript portfolio architecture in the Gunadeep- repository.',
      'Additional hands-on coursework and practice repositories on GitHub, including C programming (2D Graphic Editor) and JavaScript apps.',
      'Configured for clean builds and production deployment on Vercel.',
    ],
    technologies: ['React.js', 'TypeScript', 'C Programming', 'HTML', 'CSS', 'Vercel'],
    githubUrl: 'https://github.com/gunadeepgunadeep9-alt/Gunadeep-',
    githubLabel: 'View Source Code',
    liveDemoUrl: 'https://gunadeep-portfolio.vercel.app',
    liveDemoLabel: 'View Live Demo',
  },
];

export const ACHIEVEMENT_CATEGORIES: {
  key: AchievementCategory;
  title: string;
  promptHint: string;
}[] = [
  {
    key: 'Academic',
    title: 'Academic Achievements',
    promptHint: 'Add semester milestones, CGPA distinctions, or academic recognitions from REVA University.',
  },
  {
    key: 'Certifications',
    title: 'Technical Certifications',
    promptHint: 'Add verified certificates in Python, Machine Learning, Web Development, or SQL.',
  },
  {
    key: 'Hackathons',
    title: 'Hackathons',
    promptHint: 'Record hackathon builds, team participations, and prototype milestones.',
  },
  {
    key: 'Competitions',
    title: 'Coding Competitions',
    promptHint: 'Add algorithmic contests, coding challenges, and competitive programming results.',
  },
  {
    key: 'Workshops',
    title: 'Workshops',
    promptHint: 'Document hands-on AI/ML, IoT, or software engineering workshops attended.',
  },
  {
    key: 'Events',
    title: 'Technical Events',
    promptHint: 'Add university tech fests, symposiums, seminars, and developer meetups.',
  },
  {
    key: 'Projects',
    title: 'Project Achievements',
    promptHint: 'Highlight notable demonstrations, reviews, or awards for AquaSense AI and Campus Facility Finder.',
  },
];
