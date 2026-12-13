export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  details?: string;
  location: string;
  period: string;
  status: string;
}

export interface TechMarqueeItem {
  code: string;
  label: string;
  accentClass: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'terminal' | 'cpu' | 'database';
  accentBarClass: string;
  iconBoxClass: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  timeline?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  featured: boolean;
  repoUrl?: string;
  architectureNodes?: string[];
}

export interface CertificationItem {
  code: string;
  title: string;
  issuer: string;
  date: string;
}

export interface LeadershipItem {
  code: string;
  role: string;
  organization: string;
  period: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    brand: 'Shoaib.dev',
    initials: 'SM',
    fullName: 'Shoaib Al Mahmud Showrov',
    role: 'Frontend Developer',
    statusPill: 'Available for opportunities',
    portraitBadge: 'Open to work',
    tagline:
      'Final-year Computer Science & Engineering undergraduate at BUBT building responsive web interfaces with React.js, TypeScript, Tailwind CSS, REST APIs, and Firebase.',
    aboutParagraphs: [
      'I am a final-year B.Sc. in Computer Science & Engineering student at Bangladesh University of Business and Technology (BUBT), focused on frontend engineering and structured user interfaces.',
      'My work centers on breaking down product requirements into modular React components, maintaining predictable state across API and Firebase integrations, and keeping layouts reliable from 360px mobile screens to widescreen desktops.',
      'Across academic projects and team activities, I bring steady analytical problem-solving, clear deadline management, and thorough participation in collaborative code reviews.',
    ],
    location: 'Mirpur, Dhaka, Bangladesh',
    phone: '+880 1568-369891',
    phoneHref: 'tel:+8801568369891',
    email: 'shoaib.ma.showrov@gmail.com',
    emailHref: 'mailto:shoaib.ma.showrov@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shoaib-al-dev/',
    github: 'https://github.com/Shoaib-al',
    resumeUrl:
      'https://drive.google.com/file/d/1ZBtDTQiyjJ7wYqy10N3IkqQNxfDruoHv/view?usp=sharing',
    profileImage: '/profilepic.jpg',
    languages: [
      { name: 'Bengali', level: 'Native' },
      { name: 'English', level: 'Working Proficiency' },
    ],
    interests: [
      'Web Development',
      'Technical Writing',
      'Reading',
      'Traveling',
    ],
    quickSpecs: [
      { key: 'focus', value: 'React.js, TypeScript & UI Systems' },
      { key: 'degree', value: 'B.Sc. in CSE (4th Year, BUBT)' },
      { key: 'location', value: 'Mirpur, Dhaka, Bangladesh' },
      { key: 'availability', value: 'Frontend Roles & Internships' },
    ],
  },

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavLinkItem[],

  techMarquee: [
    { code: 'Re', label: 'React.js', accentClass: 'bg-sky-500 text-white' },
    { code: 'Ts', label: 'TypeScript', accentClass: 'bg-blue-600 text-white' },
    { code: 'Js', label: 'JavaScript', accentClass: 'bg-amber-400 text-slate-950' },
    { code: 'Tw', label: 'Tailwind CSS', accentClass: 'bg-cyan-500 text-white' },
    { code: 'Fb', label: 'Firebase', accentClass: 'bg-orange-500 text-white' },
    { code: 'Py', label: 'Python', accentClass: 'bg-emerald-600 text-white' },
    { code: 'Gt', label: 'Git & GitHub', accentClass: 'bg-slate-800 text-white dark:bg-slate-700' },
    { code: 'Pg', label: 'PostgreSQL', accentClass: 'bg-indigo-600 text-white' },
  ] as TechMarqueeItem[],

  education: [
    {
      index: '01',
      institution: 'Bangladesh University of Business and Technology (BUBT)',
      degree: 'B.Sc. in Computer Science & Engineering (CSE) — 4th Year (Ongoing)',
      location: 'Dhaka, Bangladesh',
      period: 'Expected 2026',
      status: 'Final Year Undergraduate',
    },
    {
      index: '02',
      institution: 'Lions School and College, Rangpur',
      degree: 'Higher Secondary Certificate (HSC), Science',
      details: 'GPA: 4.42 / 5.00',
      location: 'Rangpur, Bangladesh',
      period: '2021',
      status: 'Completed',
    },
    {
      index: '03',
      institution: 'Shah Bazar High School',
      degree: 'Secondary School Certificate (SSC), Science',
      details: 'GPA: 4.50 / 5.00',
      location: 'Bangladesh',
      period: '2019',
      status: 'Completed',
    },
  ] as EducationItem[],

  skillCategories: [
    {
      id: 'frontend',
      index: '01',
      title: 'Frontend Engineering',
      subtitle: 'UI architecture, responsive layouts & client state',
      iconName: 'code',
      accentBarClass: 'from-sky-500 via-cyan-400 to-blue-500',
      iconBoxClass:
        'border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400',
      skills: [
        'JavaScript (ES6+)',
        'React.js',
        'TypeScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'DOM Manipulation',
        'Single Page Applications (SPA)',
        'Responsive Web Design',
      ],
    },
    {
      id: 'core',
      index: '02',
      title: 'Programming & Core',
      subtitle: 'Problem solving, OOP & backend communication',
      iconName: 'terminal',
      accentBarClass: 'from-emerald-500 via-teal-400 to-cyan-500',
      iconBoxClass:
        'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400',
      skills: [
        'Python',
        'C++',
        'C',
        'Java',
        'Data Structures & Algorithms',
        'Object-Oriented Programming (OOP)',
        'RESTful API Integration',
      ],
    },
    {
      id: 'cloud-iot',
      index: '03',
      title: 'Data, Cloud & IoT',
      subtitle: 'Realtime sync, ML pipelines & hardware telemetry',
      iconName: 'cpu',
      accentBarClass: 'from-blue-500 via-indigo-500 to-sky-400',
      iconBoxClass:
        'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-400',
      skills: [
        'Firebase (Realtime Database, Authentication, Cloud Storage)',
        'Scikit-learn',
        'XGBoost',
        'Support Vector Machines',
        'NLP Pipelines',
        'ESP32',
        'RFID (MFRC522)',
      ],
    },
    {
      id: 'tools',
      index: '04',
      title: 'Tools & Databases',
      subtitle: 'Version control, relational data & deployment',
      iconName: 'database',
      accentBarClass: 'from-violet-500 via-indigo-500 to-sky-500',
      iconBoxClass:
        'border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-400',
      skills: [
        'Git',
        'GitHub',
        'MySQL',
        'PostgreSQL',
        'SQL',
        'Linux Shell',
        'VS Code',
        'Vercel',
        'Postman',
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'baggage-tracking',
      index: '01',
      featured: true,
      title: 'IoT-Based Intelligent Airport Baggage Tracking and Management System',
      badge: 'Undergraduate Capstone Project (CSE 498A, BUBT)',
      timeline: 'Summer 2026 – Present',
      summary:
        'Real-time airport baggage tracking, cloud monitoring, and anomaly alert platform.',
      highlights: [
        'Role-based web and mobile dashboards for passengers, airport staff, and administrators to monitor live baggage status, checkpoint history, and automated notifications.',
        'Frontend integration with Firebase Realtime Database, Authentication, and REST APIs to synchronize records from check-in and security screening through aircraft loading and arrival claim.',
        'Connects ESP32-based RFID (MFRC522) and QR code telemetry with predictive analytics to flag potential delays, misrouting, duplicate tags, and checkpoint congestion.',
      ],
      tags: [
        'React.js',
        'JavaScript',
        'REST APIs',
        'Firebase',
        'ESP32',
        'RFID (MFRC522)',
        'QR Code',
      ],
      architectureNodes: [
        'ESP32 + RFID / QR Scan',
        'Firebase Realtime Sync & REST API',
        'Anomaly Alert Module',
        'Role-Based React Dashboards',
      ],
    },
    {
      id: 'frontend-ui-collection',
      index: '02',
      featured: false,
      title: 'Frontend Web Applications & Interactive UI Components',
      badge: 'Open Source Repositories',
      summary:
        'Collection of responsive web interfaces and reusable frontend components built for modern browsers.',
      highlights: [
        'Built responsive single-page web applications and modular UI components across desktop and mobile screen sizes.',
        'Connected frontend views with RESTful APIs for dynamic state updates, form validation, and structured data rendering.',
        'Maintained clean component organization and version control via Git and GitHub.',
      ],
      tags: [
        'React.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'REST APIs',
        'Git',
      ],
      repoUrl: 'https://github.com/Shoaib-al',
    },
  ] as ProjectItem[],

  certifications: [
    {
      code: 'CERT-01',
      title: 'Advanced Learning Algorithms',
      issuer: 'DeepLearning.AI & Stanford University (Coursera)',
      date: 'Oct 2025',
    },
    {
      code: 'CERT-02',
      title: 'Supervised Machine Learning: Regression and Classification',
      issuer: 'DeepLearning.AI & Stanford University',
      date: 'Jul 2025',
    },
    {
      code: 'CERT-03',
      title: 'EY Technology Risk Virtual Job Simulation',
      issuer: 'Forage',
      date: 'Jul 2026',
    },
  ] as CertificationItem[],

  leadership: [
    {
      code: 'ACT-01',
      role: 'Volunteering Member',
      organization: 'ICPC Regional Contest Organizing Team',
      period: '2025',
    },
    {
      code: 'ACT-02',
      role: 'Executive Member',
      organization: 'BUBT Cultural Club',
      period: '2024 – 2026',
    },
    {
      code: 'ACT-03',
      role: 'Active Technical Member',
      organization: 'BUBT IT Club',
      period: '2023 – 2026',
    },
    {
      code: 'ACT-04',
      role: 'Active Member',
      organization: 'BUBT Sports Club',
      period: 'Dec 2022 – Sep 2025',
    },
  ] as LeadershipItem[],
};
