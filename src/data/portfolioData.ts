export type Language = 'es' | 'en';

export type LocalizedText = Record<Language, string>;

export type Mission = {
  id: string;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  features: Record<Language, string[]>;
  technologies: string[];
  github?: string;
  accent: 'orange' | 'blue';
};

export const ui = {
  es: {
    boot: [
      'INICIALIZANDO SISTEMA...',
      'CARGANDO PERFIL DE DESARROLLADOR...',
      'CENTRO DE COMANDO EN LÍNEA',
    ],
    welcome: 'BIENVENIDO COMANDANTE',
    title: 'MISSION CONTROL: DAVID GALINDO',
    role: 'DESARROLLADOR FULL STACK',
    stats: 'ESTADÍSTICAS DEL DESARROLLADOR',
    missionSelect: 'SELECCIÓN DE MISIÓN',
    profile: 'PERFIL',
    activeMission: 'MISIÓN ACTIVA',
    systems: 'SISTEMAS',
    features: 'FUNCIONALIDADES',
    tech: 'TECNOLOGÍAS',
    viewGithub: 'GitHub',
    viewDetails: 'Detalles',
    downloadCv: 'Descargar CV',
    contact: 'Contacto',
    contactAvailable:
      'Disponible para oportunidades como Desarrollador Full Stack Laravel / React / Flutter y proyectos relacionados con IA aplicada al desarrollo de software.',
    professionalProfile:
      'Desarrollador Full Stack con 2 años de experiencia freelance creando soluciones web y móviles para negocios reales. Especializado en Laravel, PHP, React, Flutter, APIs REST, MySQL y despliegue en VPS Linux. Experiencia desarrollando sistemas empresariales completos para boticas y hotelería. Utilizo herramientas de Inteligencia Artificial como ChatGPT y Codex para acelerar el desarrollo, analizar errores, refactorizar código y mejorar la calidad de las soluciones.',
    education: 'Educación',
    educationItems: [
      'Estudios en Ingeniería de Sistemas.',
      'Próximo ingreso a Ingeniería de Software con especialización en Inteligencia Artificial en 2026.',
    ],
    languages: 'Idiomas',
    languageItems: ['Español: Nativo', 'Inglés: Intermedio'],
  },
  en: {
    boot: [
      'INITIALIZING SYSTEM...',
      'LOADING DEVELOPER PROFILE...',
      'COMMAND CENTER ONLINE',
    ],
    welcome: 'WELCOME COMMANDER',
    title: 'MISSION CONTROL: DAVID GALINDO',
    role: 'FULL STACK DEVELOPER',
    stats: 'DEVELOPER STATS',
    missionSelect: 'MISSION SELECT',
    profile: 'PROFILE',
    activeMission: 'ACTIVE MISSION',
    systems: 'SYSTEMS',
    features: 'FEATURES',
    tech: 'TECHNOLOGIES',
    viewGithub: 'GitHub',
    viewDetails: 'Details',
    downloadCv: 'Download CV',
    contact: 'Contact',
    contactAvailable:
      'Available for opportunities as a Full Stack Laravel / React / Flutter Developer and projects related to AI-assisted software development.',
    professionalProfile:
      'Full Stack Developer with 2+ years of freelance experience building web and mobile solutions for real businesses. Specialized in Laravel, PHP, React, Flutter, REST APIs, MySQL, and VPS Linux deployment. Experienced in developing complete business systems for pharmacy and hotel management. I use AI tools such as ChatGPT and Codex to accelerate development, analyze bugs, refactor code, and improve software quality.',
    education: 'Education',
    educationItems: [
      'Studies in Systems Engineering.',
      'Upcoming Software Engineering studies focused on Artificial Intelligence in 2026.',
    ],
    languages: 'Languages',
    languageItems: ['Spanish: Native', 'English: Intermediate'],
  },
} as const;

export const stats = [
  { label: 'Experience', value: '2+ years freelance' },
  { label: 'Projects', value: '17+ repositories' },
  { label: 'Main Stack', value: 'Laravel / React / Flutter' },
  { label: 'AI Workflow', value: 'ChatGPT + Codex' },
  { label: 'Backend', value: 'Laravel, PHP, MySQL, REST APIs' },
  { label: 'Frontend', value: 'React, TypeScript, Tailwind CSS' },
  { label: 'Mobile', value: 'Flutter, Dart' },
  { label: 'DevOps', value: 'Git, GitHub, VPS Linux' },
];

export const skillBars = [
  { label: 'Laravel', value: 85 },
  { label: 'React', value: 75 },
  { label: 'Flutter', value: 80 },
  { label: 'MySQL', value: 75 },
  { label: 'APIs REST', value: 85 },
  { label: 'AI-Assisted Development', value: 90 },
  { label: 'Git/GitHub', value: 80 },
  { label: 'VPS Deploy', value: 75 },
];

export const profile = {
  name: 'David Galindo Solis',
  role: 'Full Stack Developer',
  location: 'Lima, Perú',
  english: 'Intermediate',
  status: 'Available for software opportunities',
  specialty: 'Laravel, React, Flutter, AI-Assisted Development',
  github: 'https://github.com/Galindo1206',
  linkedin: 'https://www.linkedin.com/in/david-galindo-solis-4b93392b8',
  email: 'davidsolis12062001@gmail.com',
};

export const missions: Mission[] = [
  {
    id: 'kunanfarma-system',
    code: 'Mission 01',
    title: {
      es: 'KunanFarma System',
      en: 'KunanFarma System',
    },
    description: {
      es: 'Sistema integral para la gestión de una botica. Incluye backend, panel administrativo y aplicación móvil conectados mediante API REST.',
      en: 'Complete pharmacy management system including backend, admin panel, and mobile app connected through a REST API.',
    },
    features: {
      es: [
        'Arquitectura completa web, API y móvil',
        'Autenticación con Laravel Sanctum',
        'Gestión de productos, categorías, inventario y usuarios',
        'Despliegue en VPS Linux con base de datos MySQL',
      ],
      en: [
        'Complete web, API, and mobile architecture',
        'Laravel Sanctum authentication',
        'Product, category, inventory, and user management',
        'VPS Linux deployment with MySQL database',
      ],
    },
    technologies: ['Laravel', 'PHP', 'React', 'Flutter', 'MySQL', 'Sanctum', 'VPS Linux'],
    github: 'https://github.com/Galindo1206',
    accent: 'orange',
  },
  {
    id: 'kunanfarma-api',
    code: 'Mission 02',
    title: {
      es: 'KunanFarma Backend API',
      en: 'KunanFarma Backend API',
    },
    description: {
      es: 'API REST desarrollada con Laravel para autenticación, productos, categorías, inventario, usuarios y operaciones administrativas.',
      en: 'REST API built with Laravel for authentication, products, categories, inventory, users, and administrative operations.',
    },
    features: {
      es: ['Endpoints REST', 'Sanctum y verificación de correo', 'Recuperación de contraseña', 'Operaciones administrativas'],
      en: ['REST endpoints', 'Sanctum and email verification', 'Password recovery', 'Administrative operations'],
    },
    technologies: ['Laravel', 'PHP', 'MySQL', 'Laravel Sanctum', 'REST API'],
    github: 'https://github.com/Galindo1206',
    accent: 'blue',
  },
  {
    id: 'kunanfarma-admin',
    code: 'Mission 03',
    title: {
      es: 'KunanFarma Admin Panel',
      en: 'KunanFarma Admin Panel',
    },
    description: {
      es: 'Panel administrativo desarrollado con React, Vite y Tailwind CSS para gestionar productos, categorías, inventario y usuarios.',
      en: 'Admin panel built with React, Vite, and Tailwind CSS to manage products, categories, inventory, and users.',
    },
    features: {
      es: ['Dashboard administrativo', 'Gestión de productos y categorías', 'Flujos conectados a API', 'UI responsive'],
      en: ['Administrative dashboard', 'Product and category management', 'API-connected flows', 'Responsive UI'],
    },
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'React Router'],
    github: 'https://github.com/Galindo1206',
    accent: 'orange',
  },
  {
    id: 'kunanfarma-mobile',
    code: 'Mission 04',
    title: {
      es: 'KunanFarma Mobile App',
      en: 'KunanFarma Mobile App',
    },
    description: {
      es: 'Aplicación móvil desarrollada en Flutter conectada al backend mediante API REST.',
      en: 'Mobile application built with Flutter and connected to the backend through a REST API.',
    },
    features: {
      es: ['App móvil multiplataforma', 'Conexión con API REST', 'Experiencia enfocada en negocio', 'Flujos de consulta y gestión'],
      en: ['Cross-platform mobile app', 'REST API connection', 'Business-focused experience', 'Query and management flows'],
    },
    technologies: ['Flutter', 'Dart', 'REST API'],
    github: 'https://github.com/Galindo1206',
    accent: 'blue',
  },
  {
    id: 'hotel-management',
    code: 'Mission 05',
    title: {
      es: 'Hotel Management System',
      en: 'Hotel Management System',
    },
    description: {
      es: 'Sistema para administración y control de equipos de hotel, gestión de inventario y módulos administrativos.',
      en: 'System for hotel equipment administration and control, inventory management, and administrative modules.',
    },
    features: {
      es: ['Inventario hotelero', 'Control de equipos', 'Módulos administrativos', 'Base de datos MySQL'],
      en: ['Hotel inventory', 'Equipment control', 'Administrative modules', 'MySQL database'],
    },
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Galindo1206',
    accent: 'orange',
  },
  {
    id: 'reservation-web',
    code: 'Mission 06',
    title: {
      es: 'Reservation Web',
      en: 'Reservation Web',
    },
    description: {
      es: 'Sistema web de reservas orientado a la gestión de servicios y disponibilidad.',
      en: 'Reservation web system focused on service and availability management.',
    },
    features: {
      es: ['Flujo de reservas', 'Gestión de disponibilidad', 'Interfaz web clara', 'Experiencia de servicio'],
      en: ['Reservation flow', 'Availability management', 'Clear web interface', 'Service-focused experience'],
    },
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Galindo1206',
    accent: 'blue',
  },
  {
    id: 'contact',
    code: 'Mission 07',
    title: {
      es: 'About / Contact',
      en: 'About / Contact',
    },
    description: {
      es: 'Disponible para oportunidades como Desarrollador Full Stack Laravel / React / Flutter y proyectos relacionados con IA aplicada al desarrollo de software.',
      en: 'Available for opportunities as a Full Stack Laravel / React / Flutter Developer and projects related to AI-assisted software development.',
    },
    features: {
      es: ['Contacto profesional', 'Perfil bilingüe', 'Disponibilidad laboral', 'Enfoque en software empresarial'],
      en: ['Professional contact', 'Bilingual profile', 'Open to opportunities', 'Business software focus'],
    },
    technologies: ['Laravel', 'React', 'Flutter', 'AI Workflow'],
    accent: 'orange',
  },
];
