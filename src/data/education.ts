import { Education } from '@/types/experience';

export const educations: Education[] = [
  {
    id: 'ubp-diploma',
    degree: {
      es: 'Diploma en Desarrollo Web Full Stack',
      en: 'Full Stack Web Development Diploma',
    },
    institution: 'Universidad Blas Pascal',
    period: {
      es: '2026',
      en: '2026',
    },
    description: {
      es: 'Programa universitario enfocado en arquitecturas web avanzadas, patrones de diseño de software, seguridad en APIs e integración continua para aplicaciones modernas.',
      en: 'University program focused on advanced web architectures, software design patterns, API security and continuous integration for modern applications.',
    },
    location: {
      es: 'Córdoba, Argentina',
      en: 'Córdoba, Argentina',
    },
    tags: {
      es: ['Arquitectura Web', 'Diseño de APIs REST', 'Seguridad Web', 'Patrones de Diseño', 'TypeScript Avanzado'],
      en: ['Web Architecture', 'REST API Design', 'Web Security', 'Design Patterns', 'Advanced TypeScript'],
    },
  },
  {
    id: 'soy-henry',
    degree: {
      es: 'Bootcamp Full Stack Developer',
      en: 'Full Stack Developer Bootcamp',
    },
    institution: 'Soy Henry',
    period: {
      es: '2023',
      en: '2023',
    },
    hours: 800,
    description: {
      es: 'Programa intensivo de formación teórico-práctica de más de 800 horas emulando un entorno laboral real.',
      en: 'Intensive theoretical and practical program of over 800 hours simulating a real work environment.',
    },
    location: {
      es: 'Remoto',
      en: 'Remote',
    },
    tags: {
      es: ['JavaScript ES6+', 'React.js & Redux', 'Node.js & Express', 'PostgreSQL & ORM (Sequelize)', 'Git & GitHub Workflow', 'Metodologías Ágiles (Scrum)', 'Trabajo Colaborativo en Equipo'],
      en: ['JavaScript ES6+', 'React.js & Redux', 'Node.js & Express', 'PostgreSQL & ORM (Sequelize)', 'Git & GitHub Workflow', 'Agile Methodologies (Scrum)', 'Team Collaboration'],
    },
    certificateUrl: '',
  },
  {
    id: 'utn-frontend',
    degree: {
      es: 'Introducción al Desarrollo Front-end',
      en: 'Introduction to Front-end Development',
    },
    institution: 'UTN Córdoba',
    period: {
      es: '2024',
      en: '2024',
    },
    location: {
      es: 'Córdoba, Argentina',
      en: 'Córdoba, Argentina',
    },
  },
];
