import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'nexo',
    slug: 'nexo-ai-inventory',
    year: '2026',
    title: {
      es: 'Nexo — AI Inventory Agent',
      en: 'Nexo — AI Inventory Agent',
    },
    subtitle: {
      es: 'Agente de IA para inventarios',
      en: 'AI inventory agent',
    },
    summary: {
      es: 'Consultá el stock en lenguaje natural. El agente usa function calling y pide tu confirmación antes de crear, editar o eliminar productos.',
      en: 'Check stock in natural language. The agent uses function calling and asks for your confirmation before adding, editing or deleting products.',
    },
    description: {
      es: 'MVP local con React, FastAPI y MongoDB. El agente usa DeepSeek vía OpenRouter para consultar el inventario mediante function calling. Valida los argumentos y requiere confirmación humana antes de aplicar cambios.',
      en: 'Local MVP built with React, FastAPI and MongoDB. The agent uses DeepSeek via OpenRouter to query inventory through function calling. It validates arguments and requires human confirmation before applying changes.',
    },
    role: {
      es: 'Desarrollador Full Stack',
      en: 'Full Stack Developer',
    },
    category: ['Full Stack', 'AI Agents'],
    status: 'en desarrollo',
    cover: {
      src: '/images/nexo.png',
      alt: {
        es: 'Asistente de Nexo con consultas sugeridas sobre stock y precios, y aviso de confirmación de cambios.',
        en: 'Nexo assistant with suggested stock and price queries and a notice that changes require confirmation.',
      },
    },
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'MongoDB', 'AI Agents'],
    links: { repo: 'https://github.com/aguspurici/nexo-ai-inventory' },
    featured: true,
    wide: true,
    period: {
      es: 'MVP local',
      en: 'Local MVP',
    },
  },
  {
    id: 'library-management',
    slug: 'libros',
    year: 'PENDIENTE',
    title: {
      es: 'Sistema de Gestión de Libros',
      en: 'Book Management System',
    },
    subtitle: {
      es: 'Full Stack App & Auth',
      en: 'Full Stack App & Auth',
    },
    summary: {
      es: 'Aplicación Full Stack con autenticación y CRUD de libros.',
      en: 'Full Stack application with authentication and book CRUD.',
    },
    description: {
      es: 'Aplicación Full Stack con autenticación de usuarios, CRUD de libros y gestión avanzada de catálogos bibliográficos. Frontend SPA responsivo y backend robusto con validaciones automáticas.',
      en: 'Full Stack application with user authentication, book CRUD and advanced management of bibliographic catalogs. Responsive SPA frontend and robust backend with automatic validation.',
    },
    role: {
      es: 'PENDIENTE',
      en: 'PENDIENTE',
    },
    category: ['Full Stack', 'Backend'],
    status: 'en desarrollo',
    cover: {
      src: '/images/projects/library-management.jpg',
      alt: {
        es: 'Portada del Sistema de Gestión de Libros',
        en: 'Book Management System cover',
      },
    },
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    links: {
      demo: 'PENDIENTE',
      repo: 'PENDIENTE',
    },
    featured: true,
    period: {
      es: 'Marzo 2026',
      en: 'March 2026',
    },
    demoUrl: '',
    githubUrl: '',
    headerTone: 'neutral',
  },
  {
    id: 'smp-alarmas',
    slug: 'smp-alarmas',
    year: 'PENDIENTE',
    title: {
      es: 'SMP Alarmas - Sitio Institucional',
      en: 'SMP Alarmas - Corporate Website',
    },
    subtitle: {
      es: 'Web Institucional Responsiva',
      en: 'Responsive Corporate Website',
    },
    summary: {
      es: 'Sitio web institucional moderno para empresa de seguridad.',
      en: 'Modern corporate website for a security company.',
    },
    description: {
      es: 'Sitio web institucional moderno para empresa de seguridad. Enfoque en experiencia de usuario, diseño responsivo mobile-first y optimización de navegación con componentes altamente reutilizables.',
      en: 'Modern corporate website for a security company. Focus on user experience, mobile-first responsive design and navigation optimization with highly reusable components.',
    },
    role: {
      es: 'PENDIENTE',
      en: 'PENDIENTE',
    },
    category: ['Frontend'],
    status: 'en producción',
    cover: {
      src: '/images/smpalarmas.png',
      alt: {
        es: 'Portada de SMP Alarmas',
        en: 'SMP Alarmas cover',
      },
    },
    stack: ['React', 'TypeScript', 'CSS3'],
    links: {
      demo: 'PENDIENTE',
      repo: 'PENDIENTE',
    },
    featured: true,
    period: {
      es: 'Dic 2025 - Feb 2026',
      en: 'Dec 2025 - Feb 2026',
    },
    demoUrl: '',
    githubUrl: '',
    headerTone: 'accent',
  },
  {
    id: 'lumen-sal',
    slug: 'lumen-sal',
    year: '2026',
    title: {
      es: 'Lumen Sal',
      en: 'Lumen Sal',
    },
    subtitle: {
      es: 'Brand Identity & Product Design',
      en: 'Brand Identity & Product Design',
    },
    summary: {
      es: 'Identidad visual para un complejo de departamentos boutique.',
      en: 'Visual identity for a boutique residential complex.',
    },
    description: {
      es: 'Identidad visual para un complejo de departamentos boutique. Sistema tipográfico con serif itálica y sans geométrica, aplicado a señalética, web y material gráfico.',
      en: 'Visual identity for a boutique residential complex. Italic serif and geometric sans system applied to signage, web and print material.',
    },
    role: {
      es: 'Designer',
      en: 'Designer',
    },
    category: ['Branding'],
    status: 'en producción',
    cover: {
      src: '/images/projects/lumen-sal.jpg',
      alt: {
        es: 'Lumen Sal',
        en: 'Lumen Sal',
      },
    },
    stack: ['Figma'],
    featured: false,
    period: {
      es: '2026',
      en: '2026',
    },
    demoUrl: '',
    githubUrl: '',
    headerTone: 'neutral',
  },
  {
    id: 'toma-nota',
    slug: 'toma-nota',
    year: '2025',
    title: {
      es: 'Toma Nota',
      en: 'Toma Nota',
    },
    subtitle: {
      es: 'Brand Identity & Product Design',
      en: 'Brand Identity & Product Design',
    },
    summary: {
      es: 'Marca y diseño de producto para una app de notas rápidas.',
      en: 'Brand and product design for a quick-notes app.',
    },
    description: {
      es: 'Marca y diseño de producto para una app de notas rápidas pensada para viajeros. Identidad basada en un búho minimalista y paleta cálida.',
      en: 'Brand and product design for a quick-notes app built for travelers. Identity based on a minimalist owl and a warm palette.',
    },
    role: {
      es: 'Designer',
      en: 'Designer',
    },
    category: ['Branding'],
    status: 'en producción',
    cover: {
      src: '/images/projects/toma-nota.jpg',
      alt: {
        es: 'Toma Nota',
        en: 'Toma Nota',
      },
    },
    stack: ['Figma'],
    featured: false,
    period: {
      es: '2025',
      en: '2025',
    },
    demoUrl: '',
    githubUrl: '',
    headerTone: 'neutral',
  },
  {
    id: 'kailua',
    slug: 'kailua',
    year: '2025',
    title: {
      es: 'Kailua',
      en: 'Kailua',
    },
    subtitle: {
      es: 'Development & E-commerce',
      en: 'Development & E-commerce',
    },
    summary: {
      es: 'Tienda online y reservas para un restaurante frente al mar.',
      en: 'Online store and booking system for a seaside restaurant.',
    },
    description: {
      es: 'Tienda online y reservas para un restaurante frente al mar. Catálogo, carrito y sistema de reservas integrados con un panel de administración simple.',
      en: 'Online store and booking system for a seaside restaurant. Catalog, cart and reservations integrated with a simple admin panel.',
    },
    role: {
      es: 'Full Stack',
      en: 'Full Stack',
    },
    category: ['Full Stack', 'Frontend'],
    status: 'en producción',
    cover: {
      src: '/images/projects/kailua.jpg',
      alt: {
        es: 'Kailua',
        en: 'Kailua',
      },
    },
    stack: ['React', 'Node.js', 'PostgreSQL'],
    featured: false,
    period: {
      es: '2025',
      en: '2025',
    },
    demoUrl: '',
    githubUrl: '',
    headerTone: 'accent',
  },
];
