import { credentialsEs } from './credentials.js';
import { projectsEs } from './projects.js';

const languageOptions = [
  { value: 'en', shortLabel: 'EN' },
  { value: 'es', shortLabel: 'ES' }
];

export const portfolioEs = {
  meta: {
    title: 'Regina Rodríguez | Microsoft 365 Solutions Developer',
    description:
      'Microsoft 365 Solutions Developer especializada en SharePoint Online, Power Platform, diseño de soluciones e IA aplicada.'
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    header: {
      brandTagline: 'Microsoft 365 / Modern Work',
      contactCta: 'Hablemos',
      navigationLabel: 'Navegación principal',
      openMenuLabel: 'Abrir menú',
      closeMenuLabel: 'Cerrar menú',
      language: {
        label: 'Idioma',
        options: languageOptions
      }
    },
    hero: {
      sceneLabel: 'Red interactiva',
      sceneHint: 'Mueve el cursor y pulsa para fijar una ruta.'
    },
    sections: {
      about: 'Perfil profesional',
      skills: 'Capacidades'
    },
    experience: {
      eyebrow: 'Experiencia',
      remote: 'Remoto'
    },
    caseStudies: {
      eyebrow: 'Casos de estudio',
      businessCase: 'Caso empresarial anonimizado',
      prototype: 'Prototipo exploratorio',
      contribution: 'Mi contribución técnica',
      flow: 'Esquema funcional',
      proposal: 'Mejora propuesta',
      validation: 'Próxima validación'
    },
    innovation: {
      eyebrow: 'Innovación e IA aplicada'
    },
    projects: {
      eyebrow: 'Proyectos técnicos',
      impactLabel: 'Decisión técnica',
      repositoryLabel: 'Repositorio',
      livePreviewLabel: 'Ver demo'
    },
    certifications: {
      eyebrow: 'Credenciales'
    },
    insights: {
      eyebrow: 'Technical Insights'
    },
    contact: {
      eyebrow: 'Contacto'
    }
  },
  navigation: [
    { label: 'Perfil', href: '#about' },
    { label: 'Capacidades', href: '#skills' },
    { label: 'Experiencia', href: '#experience' },
    { label: 'Casos + IA', href: '#case-studies' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Credenciales', href: '#certifications' },
    { label: 'Contacto', href: '#contact' }
  ],
  hero: {
    name: 'Regina Rodríguez',
    specialty: 'Modern Work + IA aplicada',
    title: 'Microsoft 365 Solutions Developer',
    subtitle:
      'Profesional especializada en Microsoft 365, Modern Work y SharePoint Online, con experiencia desde 2022 en diseño, desarrollo e integración de soluciones empresariales.',
    description:
      'Combino ingeniería de software, automatización, servicios Azure e inteligencia artificial aplicada con una creciente responsabilidad en análisis, diseño técnico, interlocución con cliente y acompañamiento a equipos de desarrollo.',
    primaryCta: { label: 'Ver casos de estudio', href: '#case-studies' },
    secondaryCta: { label: 'Contactar', href: '#contact' },
    pillars: [
      { id: 'work', title: 'Modern Work', description: 'Microsoft 365, SharePoint y modernización' },
      { id: 'design', title: 'Solution Design', description: 'Análisis, diseño técnico y decisiones de solución' },
      { id: 'engineering', title: 'Engineering & ALM', description: 'Desarrollo, integraciones y calidad técnica' },
      { id: 'azure', title: 'Azure & Automation', description: 'Servicios cloud, automatización y aprovisionamiento' },
      { id: 'ai', title: 'Applied AI', description: 'Copilot, agentes, innovación y aceleradores' }
    ]
  },
  about: {
    title: 'Cómo trabajo con clientes y equipos',
    paragraphs: [
      'Antes de proponer una tecnología, pregunto quién va a usar la solución, qué información necesita y quién se encargará de mantenerla. Con esas respuestas comparo alternativas y explico al cliente qué implica cada opción.',
      'Trabajo con el equipo en las decisiones que más afectan al desarrollo. Reviso código, pruebo las integraciones que plantean más dudas y documento el porqué de cada decisión.'
    ]
  },
  skills: {
    title: 'Tecnologías y prácticas de desarrollo',
    groups: [
      {
        mark: 'AI',
        title: 'Applied AI',
        items: [
          'Copilot Studio', 'Microsoft 365 Copilot', 'GitHub Copilot',
          'Agentes de IA', 'Assets reutilizables', 'Aceleradores', 'Pruebas de concepto (POCs)'
        ]
      },
      {
        mark: 'SD',
        title: 'Solution Design & Technical Leadership',
        items: [
          'Análisis de requisitos', 'Evaluación de viabilidad', 'Diseño técnico', 'Estimación de esfuerzos',
          'Revisión de código', 'Interlocución con cliente', 'Acompañamiento técnico'
        ]
      },
      {
        mark: 'SP',
        title: 'Microsoft 365 & SharePoint',
        items: [
          'SharePoint Online', 'SharePoint Server 2016', 'SPFx', 'React', 'TypeScript',
          'Fluent UI', 'PnPjs', 'ShareGate', 'SPMT'
        ]
      },
      {
        mark: 'PP',
        title: 'Power Platform & Automation',
        items: [
          'Power Apps', 'Power Automate', 'Dataverse (POCs)',
          'Conectores', 'Automatización de procesos', 'Aprovisionamiento de sitios'
        ]
      },
      {
        mark: 'AZ',
        title: 'Azure, Integration & ALM',
        items: [
          'Microsoft Graph', 'REST APIs', 'Azure Functions', 'Azure Web Apps', 'Azure Automation',
          'Runbooks', 'PnP PowerShell', 'Azure DevOps', 'Git', '.NET'
        ]
      }
    ]
  },
  experience: {
    title: 'Trayectoria profesional',
    stages: [
      {
        company: 'Sogeti',
        period: 'Mar 2025 – Actualidad',
        title: 'Power Platform & SharePoint Developer',
        items: [
          'Diseño y desarrollo soluciones para Microsoft 365. Creo componentes SPFx en SharePoint Online y los integro con Microsoft Graph, APIs REST, servicios .NET y Azure Functions.',
          'Desarrollo aplicaciones y flujos con Power Apps y Power Automate. Automatizo el aprovisionamiento de sitios y permisos con PnP PowerShell y runbooks de Azure Automation. También despliego servicios en Azure Web Apps.',
          'Analizo requisitos con el cliente, estimo esfuerzos y evalúo alternativas con arquitectos. Acompaño a otros desarrolladores y participo en iniciativas de innovación con Copilot Studio, Microsoft 365 Copilot y GitHub Copilot.'
        ]
      },
      {
        company: 'Hiberus',
        period: 'Oct 2022 – Mar 2025',
        title: 'SharePoint Developer',
        items: [
          'Administré entornos de SharePoint y participé en migraciones de SharePoint Server 2016 a SharePoint Online con ShareGate, SharePoint Migration Tool (SPMT) y plantillas PnP.',
          'Desarrollé componentes SPFx con React, TypeScript, PnPjs y Fluent UI, conectados a APIs REST y servicios .NET. Gestioné permisos en Active Directory y automaticé procesos con Power Automate y PowerShell.',
          'Trabajé con Azure DevOps para el control de versiones y el seguimiento de tareas. Revisé código, realicé pruebas antes de los despliegues, preparé documentación y resolví incidencias de usuarios.'
        ]
      }
    ]
  },
  caseStudies: {
    title: 'Decisiones técnicas en tres proyectos',
    items: [
      {
        title: 'Enterprise SharePoint Provisioning',
        challenge: 'Crear espacios de colaboración en SharePoint Online con una aprobación previa y permisos coherentes entre sitios.',
        contribution: 'Definí el flujo y estimé el esfuerzo. Diseñé la integración con Azure para que, tras la aprobación, se crease el sitio de SharePoint y se asignasen permisos por grupo de seguridad.',
        flow: [
          { icon: 'approval', text: 'Solicitud y aprobación del sitio' },
          { icon: 'automation', text: 'Aprovisionamiento desde Azure' },
          { icon: 'access', text: 'Sitio de SharePoint con permisos por grupo' }
        ],
        nextStep: 'Pedir a los propietarios que revisen periódicamente los accesos y confirmen si el sitio sigue en uso.'
      },
      {
        title: 'Enterprise People Directory',
        challenge: 'Buscar personas en un directorio de unos 500.000 usuarios sin descargar todos los perfiles en el navegador.',
        contribution: 'Participé en el diseño de los contratos de la API y en la integración de fuentes. Definí con el equipo cómo filtrar y paginar en el servidor para devolver solo los resultados de la página solicitada.',
        flow: [
          { icon: 'search', text: 'Búsqueda con filtros' },
          { icon: 'api', text: 'API con filtrado y paginación en servidor' },
          { icon: 'results', text: 'Una página de perfiles por petición' }
        ],
        nextStep: 'Medir la latencia de las consultas más frecuentes bajo carga antes de decidir qué índices o cachés añadir.'
      },
      {
        title: 'AI-powered Enterprise Knowledge',
        prototype: true,
        challenge: 'Consultar documentos internos con un agente que respete los permisos de acceso y cite sus fuentes.',
        contribution: 'Acoté las fuentes de Microsoft 365 para el prototipo en Copilot Studio y definí cómo debe responder el agente cuando la documentación disponible no basta.',
        flow: [
          { icon: 'question', text: 'Pregunta al agente de Copilot Studio' },
          { icon: 'sources', text: 'Consulta de fuentes permitidas' },
          { icon: 'agent', text: 'Respuesta con referencias o aviso de falta de datos' }
        ],
        nextStep: 'Repetir las mismas preguntas con distintos perfiles de acceso y comprobar que las referencias respaldan cada respuesta.'
      }
    ]
  },
  innovation: {
    title: 'Cómo aplico la IA al trabajo diario',
    items: [
      {
        id: 'agents',
        status: 'Pruebas de concepto',
        title: 'Agentes para tareas concretas',
        contribution: 'Comparo lo que puede resolver Microsoft 365 Copilot con lo que requiere un agente propio en Copilot Studio. En las demos pruebo qué instrucciones y fuentes necesita cada tarea.'
      },
      {
        id: 'assets',
        status: 'En desarrollo',
        title: 'Assets y aceleradores',
        contribution: 'Convierto patrones que se repiten en las pruebas de concepto en componentes y plantillas que el equipo puede adaptar al siguiente proyecto.'
      },
      {
        id: 'development',
        status: 'Uso en desarrollo',
        title: 'GitHub Copilot',
        contribution: 'Uso Copilot para explorar alternativas de implementación, proponer casos de prueba y preparar documentación. Contrasto cada sugerencia con el código y los requisitos del proyecto.'
      }
    ]
  },
  projects: projectsEs,
  certifications: credentialsEs,
  insights: {
    title: 'Cómo comparto conocimiento técnico',
    items: [
      {
        label: 'Divulgación',
        title: 'La Voz de Sogeti',
        copy: 'Escribo artículos sobre novedades de Microsoft y explico cómo aplicarlas a problemas habituales en proyectos de empresa.',
        visibility: 'Publicación interna'
      },
      {
        label: 'Investigación',
        title: 'Microsoft Capability Watch',
        copy: 'Analizo nuevas funciones y preparo demostraciones para valorar su utilidad, sus requisitos y sus límites antes de recomendarlas.',
        visibility: 'Seguimiento continuo'
      },
      {
        label: 'Adopción',
        title: 'Documentación y guías',
        copy: 'Documento las decisiones para el equipo técnico y preparo manuales y presentaciones que explican a los usuarios cómo realizar sus tareas.',
        visibility: 'Material de proyecto'
      }
    ]
  },
  contact: {
    title: 'Hablemos de tu proyecto',
    description: 'Puedes escribirme por correo o por LinkedIn para hablar de una colaboración o una oportunidad profesional.',
    availability: ['Trabajo en remoto', 'Preferencia por proyectos en inglés'],
    links: [
      {
        type: 'email',
        label: 'Email',
        value: 'regina.rguez.c@gmail.com',
        href: 'mailto:regina.rguez.c@gmail.com'
      },
      {
        type: 'resume',
        label: 'PDF · Español',
        value: 'Descargar CV',
        href: '/cv/curriculum-m365-developer-regina-rodriguez-ES.pdf'
      },
      {
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'Regina Rodríguez',
        href: 'https://www.linkedin.com/in/regina-rodriguez-m365-solutions/'
      },
      {
        type: 'github',
        label: 'GitHub',
        value: 'github.com/ladyArray',
        href: 'https://github.com/ladyArray'
      }
    ]
  }
};
