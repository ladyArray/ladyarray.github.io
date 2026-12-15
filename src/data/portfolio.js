import { portfolioEs } from './portfolio.es';

export const supportedLocales = ['en', 'es'];
export const defaultLocale = 'en';

const languageOptions = [
  { value: 'en', shortLabel: 'EN' },
  { value: 'es', shortLabel: 'ES' }
];

const portfolioEn = {
  meta: {
    title: 'Regy | Microsoft 365 & Power Platform Team Lead',
    description:
      'Microsoft 365 and Power Platform Team Lead focused on SharePoint and applied AI through Copilot, agents, reusable assets and accelerators.'
  },
  ui: {
    header: {
      brandTagline: 'Microsoft 365 / Modern Work',
      contactCta: "Let's talk",
      language: {
        label: 'Language',
        options: languageOptions
      }
    },
    hero: {
      visualDirectionEyebrow: 'Applied AI & Modern Work',
      sceneLabel: 'Resonance Lattice',
      sceneHint: 'Move through the graph and click to lock resonance paths and expose the core.'
    },
    sections: {
      about: 'Professional Profile',
      skills: 'Capabilities',
      value: 'Why This Profile'
    },
    experience: {
      eyebrow: 'Experience',
      introEyebrow: 'What this translates into',
      introStatement:
        'Technical leadership, Microsoft 365 depth and applied AI initiatives shaped through real enterprise delivery.'
    },
    projects: {
      eyebrow: 'Selected Solutions',
      roleLabel: 'Role',
      impactLabel: 'What it shows',
      repositoryLabel: 'Repository',
      livePreviewLabel: 'Live preview',
      noDemoLabel: 'No public demo yet'
    },
    contact: {
      eyebrow: 'Contact',
      replaceLabel: 'Replace'
    }
  },
  visualDirection: {
    label: 'Microsoft 365 + AI',
    statement:
      'I lead and build solutions across Microsoft 365, SharePoint and Power Platform, using Copilot, agents and AI accelerators to improve productivity, adoption and delivery.'
  },
  navigation: [
    { label: 'Mindset', href: '#about' },
    { label: 'Capabilities', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Solutions', href: '#projects' },
    { label: 'Value', href: '#value' },
    { label: 'Contact', href: '#contact' }
  ],
  hero: {
    name: 'Regy',
    title: 'Microsoft 365, Power Platform and applied AI that transform how teams work.',
    subtitle:
      'Technical leadership, Modern Work, Copilot, AI agents and automation used to turn business needs into useful, secure and scalable solutions.',
    description:
      'Microsoft 365 and SharePoint Online professional with more than five years of experience designing, building and evolving enterprise solutions. Now focused on Team Leadership and the practical application of AI through Copilot Studio, Microsoft 365 Copilot, GitHub Copilot, agents, reusable assets and accelerators.',
    primaryCta: {
      label: 'Explore solutions',
      href: '#projects'
    },
    secondaryCta: {
      label: 'Get in touch',
      href: '#contact'
    },
    highlights: [
      'Microsoft 365',
      'Power Platform',
      'SharePoint Online',
      'Copilot Studio',
      'AI Agents',
      'GitHub Copilot'
    ],
    metrics: [
      {
        label: 'Technical leadership',
        value: 'Team guidance, approach and code reviews, good practices and support for complex technical decisions.'
      },
      {
        label: 'Applied AI',
        value: 'Copilot Studio, Microsoft 365 Copilot and GitHub Copilot assessed through agents, demos and proofs of concept.'
      },
      {
        label: 'Assets & accelerators',
        value: 'Reusable components and foundations that speed up delivery and turn innovation into practical capabilities.'
      },
      {
        label: 'Client-facing delivery',
        value: 'Requirements, feasibility, proposals, POCs, documentation and implementation guidance from discovery through delivery.'
      }
    ],
    orbit: [
      {
        title: 'AI & agents',
        copy: 'Exploring and building agents, copilots and assisted experiences that solve concrete productivity and knowledge needs.'
      },
      {
        title: 'Leadership',
        copy: 'Connecting clients, teams and technology to make sound decisions, unblock problems and raise delivery quality.'
      },
      {
        title: 'Acceleration',
        copy: 'Creating reusable assets, patterns and accelerators that reduce delivery time and simplify adoption of new Microsoft capabilities.'
      }
    ]
  },
  about: {
    title: 'Technical leadership and applied AI across the Microsoft ecosystem.',
    description:
      'My background combines strong delivery experience across SharePoint Online, SPFx, React, TypeScript, Microsoft Graph, Power Platform and Azure with a natural progression into technical leadership. I contribute from early analysis and validation through implementation, deployment, documentation and continuous improvement.',
    pullQuote:
      'My focus is turning Microsoft and AI capabilities into solutions a team can deliver and a client can adopt.',
    body:
      'Alongside solution delivery, I work on innovation initiatives involving Copilot Studio, Microsoft 365 Copilot and GitHub Copilot. I create AI agents, reusable assets and accelerators, prepare demos and POCs, assess their fit for client work and share technical knowledge to support responsible, high-impact adoption.',
    highlights: [
      {
        label: '01',
        title: 'Team Leadership',
        copy: 'I guide the team through technical approaches, code reviews, good practices and complex problem solving while keeping business needs and implementation aligned.'
      },
      {
        label: '02',
        title: 'AI innovation',
        copy: 'I assess Copilot capabilities and build agents, demos and POCs to identify viable use cases for projects and client proposals.'
      },
      {
        label: '03',
        title: 'Reusable accelerators',
        copy: 'I turn technical learnings into reusable assets, patterns and accelerators that reduce lead time, standardise delivery and support adoption.'
      }
    ]
  },
  skills: {
    title: 'Capabilities for leading Microsoft 365 solutions and advancing applied AI.',
    description:
      'A blend of technical leadership, delivery experience and hands-on AI exploration that takes new capabilities from idea to an adoptable solution.',
    groups: [
      {
        label: 'Applied AI',
        title: 'Copilot, agents & accelerators',
        mark: 'AI',
        featured: true,
        copy:
          'Exploring and building AI capabilities around real use cases, from agents and POCs to reusable assets that accelerate new solutions.',
        items: [
          'Copilot Studio',
          'Microsoft 365 Copilot',
          'GitHub Copilot',
          'AI agents',
          'Reusable assets',
          'Accelerators',
          'Demos & POCs',
          'Use-case assessment'
        ]
      },
      {
        label: 'Leadership',
        title: 'Team Leadership & delivery',
        mark: 'TL',
        copy:
          'Technical guidance and client communication used to turn needs, constraints and opportunities into clear execution.',
        items: [
          'Technical coordination',
          'Client communication',
          'Requirements discovery',
          'Feasibility analysis',
          'Code reviews',
          'Good practices',
          'Mentoring & guidance'
        ]
      },
      {
        label: 'Core platform',
        title: 'SharePoint & Microsoft 365',
        mark: 'SP',
        copy:
          'The technical foundation of my profile: modern collaboration solutions built for enterprise environments with maintainability, security and adoption in mind.',
        items: [
          'SharePoint Online',
          'SPFx',
          'React',
          'TypeScript',
          'Fluent UI',
          'PnPjs',
          'Web parts & extensions',
          'Form Customizers'
        ]
      },
      {
        label: 'Automation',
        title: 'Power Platform',
        mark: 'PP',
        copy:
          'Applications and automation integrated with Microsoft 365 to simplify processes and connect information, people and decisions.',
        items: [
          'Power Apps',
          'Power Automate',
          'Copilot Studio',
          'Connectors',
          'Lists & libraries',
          'Process automation',
          'Governance & adoption'
        ]
      },
      {
        label: 'Integration',
        title: 'Azure, Graph & ALM',
        mark: 'AZ',
        copy:
          'Capabilities for integrating, deploying and operating Microsoft 365 solutions within a wider technical ecosystem.',
        items: [
          'Microsoft Graph',
          'Azure Functions',
          '.NET',
          'PowerShell & PnP',
          'Azure DevOps',
          'Deployment & provisioning',
          'Technical & functional documentation'
        ]
      }
    ]
  },
  experience: {
    title: 'From SharePoint specialisation to technical leadership and AI innovation.',
    description:
      'A professional progression combining technical depth, business awareness, team guidance and adoption of new AI capabilities across the Microsoft ecosystem.',
    signals: [
      'Technical leadership and team guidance',
      'Copilot Studio, Microsoft 365 Copilot and GitHub Copilot',
      'AI agents, reusable assets and accelerators',
      'SharePoint, SPFx, Power Platform, Graph and Azure',
      'POCs, proposals and client communication',
      'Documentation, knowledge sharing and technology adoption'
    ],
    stages: [
      {
        step: '01',
        label: 'Sogeti · Remote | Mar 2027 - Present',
        title: 'Microsoft 365 & Power Platform Team Lead',
        copy:
          'Technical leadership for Microsoft 365, SharePoint Online and Power Platform solutions, from needs analysis and proposal definition through implementation guidance. Client communication, options assessment, technical designs, diagrams, POCs and documentation, plus development coordination, approach and code reviews and support for complex decisions. Driving initiatives around Copilot Studio, Microsoft 365 Copilot and GitHub Copilot by creating agents, reusable assets, accelerators and technical content that turn emerging capabilities into practical opportunities.',
        items: [
          'Technical leadership & coordination',
          'Microsoft 365, SharePoint & Power Platform',
          'Copilot Studio & AI agents',
          'Assets, accelerators, demos & POCs',
          'Client communication & proposals',
          'Good practices, reviews & mentoring'
        ]
      },
      {
        step: '02',
        label: 'Sogeti · Remote | Mar 2025 - Mar 2027',
        title: 'SharePoint & Power Apps Developer',
        copy:
          'Built enhancements and new SharePoint Online solutions following migrations from on-premise environments. Delivered SPFx web parts, extensions and Form Customizers with React, TypeScript, Fluent UI and Node.js; integrations with Microsoft Graph, .NET, Azure Functions and Power Platform; and custom applications and automation using Power Apps and Power Automate. Also created PowerShell and PnP scripts, client POCs, functional and technical documentation, user guides and presentations to support adoption.',
        items: [
          'SharePoint Online modernisation',
          'SPFx, React, TypeScript & Fluent UI',
          'Power Apps & Power Automate',
          'Microsoft Graph, .NET & Azure Functions',
          'PowerShell & PnP',
          'POCs, documentation & adoption'
        ]
      },
      {
        step: '03',
        label: 'Hiberus · Remote | Oct 2022 - Mar 2025',
        title: 'SharePoint Developer',
        copy:
          'Developed and migrated SharePoint on-premise environments to SharePoint Online using PnP templates, building web parts and extensions with SPFx, React, PnPjs, TypeScript, SASS, Fluent UI and Material UI. Integrated .NET APIs, managed permissions and profiles, automated processes with Power Automate and administered environments with PowerShell. Worked with Azure DevOps, code reviews, ESLint and Prettier, along with documentation, support, incident resolution and pre-production testing.',
        items: [
          'On-premise to SharePoint Online migration',
          'SPFx, React, PnPjs & TypeScript',
          'PnP templates & PowerShell',
          '.NET APIs & Power Automate',
          'Azure DevOps & code reviews',
          'Testing, support & documentation'
        ]
      }
    ]
  },
  projects: {
    title: 'Selected solutions and reusable foundations for Microsoft 365, automation and innovation.',
    description:
      'A selection of public projects reflecting my technical foundation across SharePoint, collaboration and integration. That experience now informs the AI agents, reusable assets and accelerators I build for enterprise scenarios.',
    items: [
      {
        title: 'GameDirectory',
        category: 'SharePoint / Knowledge Platform',
        status: 'Flagship solution',
        featured: true,
        description:
          'A structured SharePoint Online directory built as a real SPFx solution, with catalog views, filters, detail panels, CRUD flows, file management, thematic text blocks and useful links organised around a reusable service layer.',
        stack: ['SharePoint Online', 'SPFx 1.20', 'React', 'Fluent UI', 'PnP'],
        role: 'Solution design, information model, SPFx structure and product-style interaction inside Microsoft 365.',
        impact:
          'Demonstrates how list-based SharePoint content can become a maintainable knowledge surface with reusable services, edit flows and a more application-like experience.',
        links: {
          repo: 'https://github.com/ladyArray/GameDirectory',
          demo: null
        },
        accent: ['#8967ff', '#3cb8ff']
      },
      {
        title: 'meet-manager',
        category: 'SPFx / Modern Work',
        status: 'Collaboration workflow',
        description:
          'An SPFx solution oriented to meeting management flows, built with React, Fluent UI, PnPjs and client-side routing to create a more application-like collaboration experience inside Microsoft 365.',
        stack: ['SPFx', 'React', 'TypeScript', 'Fluent UI', 'PnPjs', 'Teams'],
        role: 'SPFx structure, route-driven interaction and solution design for collaboration-heavy Microsoft 365 scenarios.',
        impact:
          'Shows how fragmented meeting coordination can move towards a clearer digital workflow with stronger structure, navigation and business-facing UX.',
        links: {
          repo: 'https://github.com/ladyArray/meet-manager',
          demo: null
        },
        accent: ['#7080ff', '#78d8ff']
      },
      {
        title: 'ReleasePilot',
        category: 'Azure / Delivery Intelligence',
        status: 'Azure-ready dashboard',
        description:
          'A release-tracking dashboard prepared for Azure Static Web Apps, with typed data, routed views, custom hooks, favourites persistence and a clear path towards Azure Functions if the solution grows beyond static data.',
        stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Azure Static Web Apps'],
        role: 'Front-end design, dashboard structure and Azure-oriented deployment setup.',
        impact:
          'Shows an Azure-ready frontend foundation, typed data flows and a practical migration path from a clean SPA to a wider cloud solution.',
        links: {
          repo: 'https://github.com/ladyArray/staticWebAppAzure',
          demo: null
        },
        accent: ['#5a7dff', '#59d7ff']
      },
      {
        title: 'ServiceDesk API',
        category: 'Services / API',
        status: 'Layered service platform',
        featured: true,
        description:
          'A layered ASP.NET Core support-ticket API organised into Domain, Application, Infrastructure and Api projects, with EF Core, SQLite, Swagger, tests, Docker and a documented growth path towards SQL Server and enterprise deployment.',
        stack: ['ASP.NET Core', '.NET 9', 'C#', 'EF Core', 'Swagger', 'Docker'],
        role: 'Technical design, domain modelling, API contracts, documentation and testing groundwork.',
        impact:
          'Shows clear separation of responsibilities and a clean path towards Azure App Service, Azure SQL and Entra ID integration.',
        links: {
          repo: 'https://github.com/ladyArray/WebApp',
          demo: null
        },
        accent: ['#5766ff', '#a7b4ff']
      },
      {
        title: 'WebApi',
        category: 'Integration foundation',
        status: 'Sandbox for future services',
        description:
          'A lightweight API-oriented repository kept as a base for service-layer exploration, decoupled planning and future integrations, useful as a placeholder for backend thinking that can mature into a wider enterprise solution.',
        stack: ['C#', 'Service planning', 'API exploration', 'Repository setup'],
        role: 'Exploration of backend structure and integration-ready foundations.',
        impact:
          'Keeps a lightweight base for decoupled services and future enterprise integrations, without pretending to be more complete than it currently is.',
        links: {
          repo: 'https://github.com/ladyArray/WebApi',
          demo: null
        },
        accent: ['#5d74ff', '#87d5ff']
      },
      {
        title: 'WikiUsers',
        category: 'Knowledge Lookup / Collaboration',
        status: 'Technical assessment turned product-like prototype',
        description:
          'An Angular-based user lookup experience created as a technical assessment, useful as a reference for searchable directory patterns, collaboration-oriented information access and product presentation under constrained scope.',
        stack: ['Angular', 'TypeScript', 'User lookup patterns', 'Search UI', 'Vercel'],
        role: 'Frontend implementation, information browsing flow and product-style presentation.',
        impact:
          'Even outside the Microsoft stack, it supports the portfolio narrative around searchable directories, collaboration surfaces and structuring information for real users.',
        links: {
          repo: 'https://github.com/ladyArray/WikiUsers',
          demo: 'https://wikiusers.vercel.app'
        },
        accent: ['#7487ff', '#9ee6ff']
      }
    ]
  },
  values: {
    title: 'What I bring is technical leadership with Microsoft depth and a focus on useful AI.',
    description:
      'I add the most value when a business need must connect with a team, a reliable platform and a genuine automation or AI opportunity.',
    items: [
      {
        mark: '01',
        title: 'SharePoint expertise without tunnel vision',
        copy: 'I can add real value in Microsoft 365 environments, especially with SharePoint Online and SPFx, while thinking beyond a single web part or isolated screen.'
      },
      {
        mark: '02',
        title: 'Leadership that moves teams forward',
        copy: 'I support decisions, reviews and complex problem solving while promoting good practices and clear communication between clients and delivery teams.'
      },
      {
        mark: '03',
        title: 'AI applied, not only explored',
        copy: 'I turn Copilot, agents and emerging capabilities into demos, POCs, reusable assets and accelerators that validate value and speed up adoption.'
      },
      {
        mark: '04',
        title: 'Clarity that supports adoption',
        copy: 'I care about visual clarity and user experience because adoption matters, especially when enterprise solutions need to feel approachable without losing technical seriousness.'
      }
    ]
  },
  contact: {
    title: 'Let’s connect around Microsoft 365, Power Platform and applied AI.',
    description:
      'I work as a Microsoft 365 & Power Platform Team Lead at Sogeti, combining technical leadership, deep SharePoint experience and the creation of AI agents, reusable assets and accelerators. If you want to turn Microsoft capabilities into adoptable, high-impact solutions, I would be glad to connect.',
    availability: [
      'Microsoft 365 Team Leadership',
      'Copilot Studio & AI agents',
      'Reusable assets & accelerators',
      'SharePoint, SPFx & Power Platform'
    ],
    links: [
      {
        type: 'email',
        label: 'Email',
        value: 'regina.rguez.c@gmail.com',
        href: 'mailto:regina.rguez.c@gmail.com'
      },
      {
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'Regina Rodriguez',
        href: 'https://www.linkedin.com/in/regina-rodriguez-sharepoint-developer/'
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

export const portfolio = {
  en: portfolioEn,
  es: portfolioEs
};
