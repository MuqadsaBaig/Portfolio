import { asset } from '../asset.js';

export const SITE_CONFIG = {
  profile: {
    name: 'Muqadsa Nawaz',
    initials: 'MN',
    role: 'Full Stack Developer',
    location: 'Lahore, Pakistan',
    email: 'muqadsabaig20@gmail.com',
    phone: '0313 7679857',
    phoneUrl: 'tel:+923137679857',
    whatsappUrl: 'https://wa.me/923137679857?text=Hi%20Muqadsa%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.',
    headline: 'Building scalable products. Engineering smarter systems.',
    introduction: 'I build secure backend systems, modern web experiences, and AI-enabled product workflows—from architecture to production.',
    experience: '3 years',
    resumeUrl: asset('/assets/Muqadsa_Nawaz_Resume.pdf'),
  },
  navigation: [
    { label: 'About', fragment: 'about' },
    { label: 'Projects', fragment: 'work' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Education', fragment: 'education' },
    { label: 'Contact', fragment: 'contact' },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/muqadsa-nawaz-37472a24a',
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
  ],
};
