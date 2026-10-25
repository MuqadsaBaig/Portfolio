export const SITE_CONFIG = {
  profile: {
    name: 'Muqadsa Nawaz',
    initials: 'MN',
    role: 'Full Stack Developer',
    location: 'Lahore, Pakistan',
    email: 'muqadsanawaz20@gmail.com',
    headline: 'Building scalable products. Engineering smarter systems.',
    introduction: 'I build secure backend systems, modern web experiences, and AI-enabled product workflows—from architecture to production.',
    experience: '3 years',
    resumeUrl: '/assets/Muqadsa_Nawaz_Resume.pdf',
  },
  navigation: [
    { label: 'About', fragment: 'about' },
    { label: 'Skills', fragment: 'expertise' },
    { label: 'Projects', fragment: 'work' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Education', fragment: 'education' },
    { label: 'Contact', fragment: 'contact' },
  ],
  social: {
    linkedin: null,
    github: null,
  },
  principles: ['Secure by design', 'Built to scale', 'Owned end to end'],
  experience: {
    period: '2024 — Present',
    role: 'Full Stack Developer',
    company: 'Tech Crusades',
    location: 'Lahore, Pakistan',
    responsibilities: [
      'Design and maintain scalable applications using NestJS, TypeScript, Node.js, PostgreSQL, and React.',
      'Build secure APIs with JWT, RBAC, and multi-tenant authorization.',
      'Design Redis caching strategies and optimize PostgreSQL schemas, queries, and indexes.',
      'Ship real-time workflows with WebSockets and Socket.IO.',
      'Support reliable delivery through Docker, Sentry, Swagger/OpenAPI, testing, and code review.',
    ],
  },
  education: [
    { period: '2021 — 2025', qualification: 'BS Software Engineering', institution: 'University of Sialkot', short: 'BSSE' },
    { period: '2020 — 2021', qualification: 'Intermediate in Computer Science', institution: 'Govt. College Sialkot', short: 'ICS' },
  ],
} as const;
