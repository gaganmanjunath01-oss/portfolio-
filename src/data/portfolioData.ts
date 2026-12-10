export type ProjectFilterCategory = 'All' | 'Web & Backend' | 'IoT' | 'Analytics';

export interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  featured?: boolean;
  tags: string[];
  categories: Exclude<ProjectFilterCategory, 'All'>[];
  description: string;
  architectureSummary: string;
  imageUrl: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PERSONAL_INFO = {
  monogram: 'GM.',
  name: 'Gagan Manjunath',
  badge: 'Open to Internships & Collaborations',
  headline: "Hi, I'm Gagan Manjunath",
  subHeadline:
    'First-Year B.Tech Student in Artificial Intelligence & Machine Learning at REVA University',
  bio: 'Building practical software solutions across web development, databases, IoT, and real-time analytics while deepening my expertise in AI/ML and cybersecurity.',
  location: 'Bengaluru, Karnataka, India',
  email: 'gaganmanjunath01@gmail.com',
  phone: '+91 8197859427',
  phoneHref: 'tel:+918197859427',
  githubUrl: 'https://github.com/gaganmanjunath01-oss',
  linkedinUrl: 'https://www.linkedin.com/in/gagan-m-1b8295447/',
  heroImage: '/src/assets/images/hero_engineering_workspace_1796400303035.jpg',
  heroImageAlt: 'Dark-mode engineering workspace with laptop code and microcontroller hardware',
};

export const EDUCATION_INFO = {
  overview:
    'Based in Bengaluru, Karnataka, I focus on hands-on academic and hackathon software development—bridging core systems programming in C and Python with modern web stacks like React and Supabase, alongside embedded IoT hardware prototyping.',
  degree: 'B.Tech – Artificial Intelligence and Machine Learning',
  institution: 'REVA University, Bengaluru',
  timeline: 'Expected Graduation: 2029',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['C', 'Python', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web & App Development',
    items: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'database',
    title: 'Database & Backend',
    items: ['MySQL', 'Supabase'],
  },
  {
    id: 'focus',
    title: 'Focus Areas',
    items: [
      'Artificial Intelligence & Machine Learning',
      'Cybersecurity',
      'Software Development',
    ],
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Web & Backend',
  'IoT',
  'Analytics',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-voice',
    title: 'CampusVoice',
    tagline: 'Student Feedback & Campus Issue Resolution Platform',
    featured: true,
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase / Supabase'],
    categories: ['Web & Backend'],
    description:
      'A centralized web platform built for university students to report campus issues, submit feedback, upvote community concerns, and track resolution status transparently with campus administration.',
    architectureSummary:
      'Structured around student issue submission, community upvoting, and transparent status tracking workflows between students and campus administration using a responsive web frontend with cloud backend persistence.',
    imageUrl: '/src/assets/images/project_campus_voice.svg',
    imageAlt:
      'Dark-mode interface visualization of CampusVoice student feedback and issue resolution tracking',
    githubUrl: 'https://github.com/gaganmanjunath01-oss/CampusVoice',
    liveDemoUrl: '',
  },
  {
    id: 'smart-road-traffic',
    title: 'Smart Road and Traffic Management System',
    tags: ['Web & Backend', 'Supabase', 'Database'],
    categories: ['Web & Backend'],
    description:
      'Academic project exploring a digital solution for road and traffic management, utilizing Supabase for real-time backend and database integration.',
    architectureSummary:
      'Structured around live intersection telemetry and incident state persistence in Supabase PostgreSQL, enabling coordinated traffic status updates and clean relational data modeling.',
    imageUrl: '/src/assets/images/project_smart_traffic_1796400302724.jpg',
    imageAlt: 'Isometric visualization of a smart road intersection traffic flow network',
    githubUrl: 'https://github.com/gaganmanjunath01-oss',
  },
  {
    id: 'iot-fire-alert',
    title: 'IoT-Based Fire Alert System',
    tags: ['IoT', 'NodeMCU', 'Hardware'],
    categories: ['IoT'],
    description:
      'Built a NodeMCU-based fire alert prototype integrating a flame sensor and buzzer with instant automated Telegram notifications for real-time alerts.',
    architectureSummary:
      'Combines an ESP8266 NodeMCU controller polling an infrared flame sensor, triggering an immediate local acoustic buzzer warning while dispatching HTTPS webhook alerts to Telegram.',
    imageUrl: '/src/assets/images/project_iot_fire_alert_1796400303230.jpg',
    imageAlt: 'NodeMCU microcontroller prototype with flame sensor and piezo buzzer on dark slate',
    githubUrl: 'https://github.com/gaganmanjunath01-oss',
  },
  {
    id: 'football-win-probability',
    title: 'Live Football Win Probability Dashboard',
    tags: ['Analytics', 'AI/ML', 'Data Visualization'],
    categories: ['Analytics'],
    description:
      'Project concept for a live football analytics dashboard leveraging match data and historical performance metrics to calculate and visualize win, draw, and loss probabilities.',
    architectureSummary:
      'Designed to ingest live match state variables alongside historical team form metrics to output dynamic win, draw, and loss probability curves in a real-time analytics interface.',
    imageUrl: '/src/assets/images/project_football_analytics_1796400303818.jpg',
    imageAlt: 'Dark-mode football tactical pitch and win probability analytics visualization',
    githubUrl: 'https://github.com/gaganmanjunath01-oss',
  },
  {
    id: 'vehicle-rental-system',
    title: 'Vehicle Rental System (Hackathon Project)',
    tags: ['Hackathon', 'Full-Stack Concept'],
    categories: ['Web & Backend'],
    description:
      'Developed a structured vehicle rental system concept and explored end-to-end software architecture during hackathon project work.',
    architectureSummary:
      'Mapped out fleet inventory states, booking lifecycle validation, and relational database schemas under rapid hackathon prototyping constraints.',
    imageUrl: '/src/assets/images/project_vehicle_rental_1796400304576.jpg',
    imageAlt: 'Scale vehicle model alongside layered frosted glass software architecture cards',
    githubUrl: 'https://github.com/gaganmanjunath01-oss',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Analysis in Python & Python for Data Science',
    issuer: 'IDM',
  },
  {
    title: 'Data Structures and Algorithms in Python',
    issuer: 'Udemy',
  },
];

export const HIGHLIGHTS: string[] = [
  'Hackathon software solution prototyping (Vehicle Rental System).',
  'Full-stack & database integration experience with React, MySQL, and Supabase.',
  'Strong algorithmic foundation through C, Python, and DSA practice.',
];
