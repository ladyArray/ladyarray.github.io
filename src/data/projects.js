import { CalendarDays, Dumbbell, Gamepad2, Headset, Rocket, UsersRound } from 'lucide-react';

const projects = [
  {
    title: 'GameDirectory',
    featured: true,
    icon: Gamepad2,
    accent: ['#8967ff', '#3cb8ff'],
    stack: ['SharePoint Online', 'SPFx', 'React', 'TypeScript', 'Fluent UI'],
    links: { repo: 'https://github.com/ladyArray/GameDirectory' },
    es: {
      status: 'Web part',
      category: 'Catálogo',
      description:
        'Convertí listas de SharePoint en un catálogo de videojuegos. Desde una misma vista se pueden filtrar títulos, editar fichas y consultar los archivos y enlaces de cada juego.',
      impact:
        'Un juego puede tener varias plataformas en una sola ficha. Al exportar a Excel, la plataforma principal y las demás quedan en columnas separadas.'
    },
    en: {
      status: 'Web part',
      category: 'Catalogue',
      description:
        'I built a video game catalogue on SharePoint lists. Users can filter games, edit entries and browse related files and links in a single view.',
      impact:
        'Each game can list multiple platforms in one entry. The Excel export puts the primary platform and the others in separate columns.'
    }
  },
  {
    title: 'Meet Manager',
    icon: CalendarDays,
    accent: ['#7080ff', '#78d8ff'],
    stack: ['SPFx', 'React', 'TypeScript', 'PnP.PowerShell', 'Teams'],
    links: { repo: 'https://github.com/ladyArray/MeetManager' },
    es: {
      status: 'Microsoft 365',
      category: 'Reuniones',
      description:
        'Reuní la agenda, las salas y el estado de cada reunión en un panel de SharePoint. También preparé scripts para crear las listas, configurar permisos e importar datos.'
    },
    en: {
      status: 'Microsoft 365',
      category: 'Meetings',
      description:
        'I brought the calendar, room details and meeting status together in a SharePoint dashboard. I also wrote scripts to create lists, configure permissions and import data.'
    }
  },
  {
    title: 'ReleasePilot',
    icon: Rocket,
    accent: ['#5a7dff', '#59d7ff'],
    stack: ['React', 'TypeScript', 'Vite', 'Azure Static Web Apps'],
    links: { repo: 'https://github.com/ladyArray/staticWebAppAzure' },
    es: {
      status: 'Prototipo',
      category: 'Lanzamientos',
      description:
        'Diseñé un panel con datos de ejemplo para seguir lanzamientos de software. Permite filtrar iniciativas, revisar hitos y riesgos y guardar favoritos en el navegador.'
    },
    en: {
      status: 'Prototype',
      category: 'Releases',
      description:
        'I designed a dashboard that uses sample data to track software releases. Users can filter initiatives, review milestones and risks, and save favourites in the browser.'
    }
  },
  {
    title: 'ServiceDesk API',
    featured: true,
    icon: Headset,
    accent: ['#5766ff', '#a7b4ff'],
    stack: ['ASP.NET Core', 'C#', 'EF Core', 'SQLite', 'Swagger', 'Docker'],
    links: { repo: 'https://github.com/ladyArray/WebApp' },
    es: {
      status: 'API REST',
      category: 'Soporte técnico',
      description:
        'Desarrollé una API para registrar incidencias, asignarlas al equipo de soporte y consultar los comentarios y cambios de estado de cada caso.',
      impact:
        'Documenté las operaciones con Swagger y añadí pruebas unitarias y de integración. La API se puede ejecutar en local con SQLite y datos de ejemplo.'
    },
    en: {
      status: 'REST API',
      category: 'Technical support',
      description:
        'I built an API for logging tickets, assigning them to support staff and tracking comments and status changes on each case.',
      impact:
        'I documented the endpoints with Swagger and added unit and integration tests. The API runs locally with SQLite and sample data.'
    }
  },
  {
    title: 'WikiUsers',
    icon: UsersRound,
    accent: ['#7487ff', '#9ee6ff'],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Vercel'],
    links: { repo: 'https://github.com/ladyArray/WikiUsers', demo: 'https://wikiusers.vercel.app/' },
    es: {
      status: 'Prueba técnica',
      category: 'Directorio',
      description:
        'Creé un directorio de usuarios conectado a una API REST. Implementé la búsqueda por identificador y los formularios para editar y validar los datos de cada perfil.'
    },
    en: {
      status: 'Coding exercise',
      category: 'Directory',
      description:
        'I built a user directory connected to a REST API. I added a search by user ID and forms for editing and validating profile details.'
    }
  },
  {
    title: 'FitBook',
    icon: Dumbbell,
    accent: ['#976dff', '#63caff'],
    stack: ['.NET MAUI', 'C#', 'XAML', 'SQLite'],
    links: { repo: 'https://github.com/ladyArray/FitBook' },
    es: {
      status: 'Multiplataforma',
      category: 'Reservas',
      description:
        'Desarrollé un sistema de reservas para un gimnasio y un panel para gestionar clases y usuarios. La aplicación comprueba las plazas disponibles y evita que las reservas se solapen.'
    },
    en: {
      status: 'Cross-platform',
      category: 'Bookings',
      description:
        'I built a gym class booking system and an admin panel for managing classes and users. The app checks availability and prevents overlapping bookings.'
    }
  }
];

function localizeProjects(language) {
  return projects.map(({ es, en, ...project }) => ({
    ...project,
    ...(language === 'es' ? es : en)
  }));
}

export const projectsEs = {
  title: 'Proyectos con código público',
  items: localizeProjects('es')
};

export const projectsEn = {
  title: 'Projects on GitHub',
  items: localizeProjects('en')
};
