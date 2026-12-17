import { Experience } from '@/types/experience';

export const experiences: Experience[] = [
  {
    id: 'freelance-fullstack',
    role: {
      es: 'Freelance Full Stack Developer',
      en: 'Freelance Full Stack Developer',
    },
    company: {
      es: 'Proyectos Independientes',
      en: 'Independent Projects',
    },
    location: {
      es: 'Córdoba, Argentina',
      en: 'Córdoba, Argentina',
    },
    period: {
      es: '2023 - Presente',
      en: '2023 - Present',
    },
    description: {
      es: 'Diseño y desarrollo integral de soluciones web a medida para diversos clientes y negocios locales.',
      en: 'End-to-end design and development of custom web solutions for various clients and local businesses.',
    },
    tasks: {
      es: [
        'Desarrollo de aplicaciones Full Stack con arquitecturas limpias y escalables.',
        'Creación de sitios web institucionales enfocados en alto rendimiento y SEO.',
        'Diseño e implementación de interfaces de usuario responsivas con optimización UX/UI.',
        'Configuración de servidores, bases de datos relacionales/no relacionales y despliegue continuo en Vercel.',
      ],
      en: [
        'Development of Full Stack applications with clean, scalable architectures.',
        'Creation of corporate websites focused on high performance and SEO.',
        'Design and implementation of responsive user interfaces with UX/UI optimization.',
        'Server setup, relational/non-relational databases and continuous deployment on Vercel.',
      ],
    },
    tags: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'FastAPI',
      'PostgreSQL',
      'MongoDB',
      'Vercel',
    ],
  },
  {
    id: 'smp-alarmas',
    role: {
      es: 'Web Developer',
      en: 'Web Developer',
    },
    company: 'SMP Alarmas',
    location: {
      es: 'Remoto',
      en: 'Remote',
    },
    period: {
      es: 'Dic 2025 - Feb 2026',
      en: 'Dec 2025 - Feb 2026',
    },
    description: {
      es: 'Sitio web institucional moderno para empresa de seguridad. Enfoque en experiencia de usuario, diseño responsivo mobile-first y optimización de navegación con componentes altamente reutilizables.',
      en: 'Modern corporate website for a security company. Focus on user experience, mobile-first responsive design and navigation optimization with highly reusable components.',
    },
    tasks: {
      es: [
        'Sitio institucional responsive con React y TypeScript; componentes reutilizables; navegación e información optimizadas.',
      ],
      en: [
        'Responsive institutional website with React and TypeScript; reusable components; optimized navigation and information.',
      ],
    },
    tags: ['React', 'TypeScript'],
  },
];
