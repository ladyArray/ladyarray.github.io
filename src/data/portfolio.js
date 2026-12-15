import { portfolioEs } from './portfolio.es';

export const supportedLocales = ['en', 'es'];
export const defaultLocale = 'en';

const languageOptions = [
  { value: 'en', shortLabel: 'EN' },
  { value: 'es', shortLabel: 'ES' }
];

const portfolioEn = {
  meta: {
    title: 'Regina Rodríguez | Microsoft 365 Solutions Developer',
    description:
      'Microsoft 365 Solutions Developer specialising in SharePoint Online, Power Platform, solution design and applied AI.'
  },
  ui: {
    skipToContent: 'Skip to content',
    header: {
      brandTagline: 'Microsoft 365 / Modern Work',
      contactCta: "Let's talk",
      navigationLabel: 'Primary navigation',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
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
      skills: 'Capabilities'
    },
    experience: {
      eyebrow: 'Experience',
      introEyebrow: 'What this translates into',
      introStatement:
        'SharePoint depth, growing solution design responsibility and applied innovation shaped through real enterprise delivery.'
    },
    caseStudies: {
      eyebrow: 'Solution Design',
      challengeLabel: 'Challenge',
      decisionsLabel: 'Decisions & criteria',
      evidenceLabel: 'Public evidence'
    },
    innovation: {
      eyebrow: 'Innovation & Applied AI',
      scopeLabel: 'Scope & maturity'
    },
    projects: {
      eyebrow: 'Selected Solutions',
      roleLabel: 'Role',
      impactLabel: 'Decisions & scope',
      repositoryLabel: 'Repository',
      livePreviewLabel: 'Live preview',
      noDemoLabel: 'No public demo yet'
    },
    certifications: {
      eyebrow: 'Certifications & professional development'
    },
    insights: {
      eyebrow: 'Technical Insights'
    },
    contact: {
      eyebrow: 'Contact',
      replaceLabel: 'Replace'
    }
  },
  visualDirection: {
    label: 'Microsoft 365 + AI',
    statement:
      'I design and build solutions across Microsoft 365, SharePoint and Power Platform, introducing automation and AI where they create practical value for productivity, adoption and delivery.'
  },
  navigation: [
    { label: 'Profile', href: '#about' },
    { label: 'Capabilities', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Cases + AI', href: '#case-studies' },
    { label: 'Projects', href: '#projects' },
    { label: 'Credentials', href: '#certifications' },
    { label: 'Contact', href: '#contact' }
  ],
  hero: {
    name: 'Regina Rodríguez',
    title: 'Microsoft 365 Solutions Developer.',
    subtitle:
      'Solution Design and Applied AI for SharePoint Online, Power Platform and Azure services that create practical value.',
    description:
      'Microsoft 365 and SharePoint Online professional with enterprise solution delivery experience since 2022. I am expanding my focus towards solution design, technical reviews, client communication and the practical assessment of Copilot, agents and accelerators.',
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
      'Solution Design'
    ],
    metrics: [
      {
        label: 'Microsoft 365 delivery',
        value: 'SharePoint and Power Platform solutions built for enterprise scenarios, modernisation and real adoption.'
      },
      {
        label: 'Solution design',
        value: 'Needs analysis, feasibility, alternatives, documentation and technical decisions shaped for maintainable delivery.'
      },
      {
        label: 'Applied AI',
        value: 'Copilot Studio, Microsoft 365 Copilot and GitHub Copilot assessed through agents, demos and proofs of concept.'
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
        title: 'Technical design',
        copy: 'Connecting requirements, constraints and technology to assess alternatives and define solutions that can evolve clearly.'
      },
      {
        title: 'Acceleration',
        copy: 'Creating reusable assets, patterns and accelerators that reduce delivery time and simplify adoption of new Microsoft capabilities.'
      }
    ]
  },
  about: {
    title: 'From implementation to Microsoft 365 solution design.',
    description:
      'My background combines delivery across SharePoint Online, SPFx, React, TypeScript, Microsoft Graph, Power Platform and Azure with growing involvement in analysis, solution definition, technical reviews, POCs and client communication.',
    pullQuote:
      'My focus is turning Microsoft and AI capabilities into solutions that are technically sound, clear to clients and adoptable by users.',
    body:
      'I also contribute to innovation initiatives involving Copilot Studio, Microsoft 365 Copilot and GitHub Copilot, creating and assessing agents, reusable assets and accelerators through demos and proofs of concept. My professional direction is towards progressively greater responsibility in technical design, team support and solution coordination.',
    highlights: [
      {
        label: '01',
        title: 'Enterprise delivery',
        copy: 'I work on Microsoft 365 solutions shaped by migrations, permissions, governance, integrations and real adoption needs.'
      },
      {
        label: '02',
        title: 'Solution Design',
        copy: 'I am extending my involvement in feasibility analysis, option definition, documentation, technical reviews and client communication.'
      },
      {
        label: '03',
        title: 'Growing applied AI practice',
        copy: 'I explore Copilot, agents, reusable assets and accelerators through use cases, demos and POCs, clearly separating prototypes, internal practice and delivered work.'
      }
    ]
  },
  skills: {
    title: 'Capabilities for building, designing and evolving Microsoft 365 solutions.',
    description:
      'A blend of technical depth, delivery experience and hands-on AI exploration connecting implementation, design and adoption.',
    groups: [
      {
        label: 'Applied AI',
        title: 'Copilot, agents & accelerators',
        mark: 'AI',
        featured: true,
        copy:
          'Hands-on exploration of Copilot Studio, Microsoft 365 Copilot and GitHub Copilot through agents, demos, POCs and accelerators in development.',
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
        label: 'Design & delivery',
        title: 'Solution Design & technical support',
        mark: 'SD',
        copy:
          'Growing involvement in solution definition and the communication needed to turn requirements and constraints into clear execution.',
        items: [
          'Requirements analysis',
          'Feasibility analysis',
          'Technical design',
          'Code reviews',
          'Good practices',
          'Documentation',
          'Client communication'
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
    title: 'A path from SharePoint delivery towards Solution Design and applied AI.',
    description:
      'A professional progression combining technical depth, business awareness and growing involvement in solution design, client work and innovation.',
    signals: [
      'Technical design and solution reviews',
      'Copilot Studio, Microsoft 365 Copilot and GitHub Copilot',
      'AI agents, reusable assets and accelerators under assessment',
      'SharePoint, SPFx, Power Platform, Graph and Azure',
      'POCs, proposals and client communication',
      'Documentation, knowledge sharing and technology adoption'
    ],
    stages: [
      {
        step: '01',
        label: 'Sogeti · Remote | Mar 2025 - Present',
        title: 'SharePoint & Power Apps Developer',
        copy:
          'I build enhancements and new SharePoint Online solutions following migrations from on-premise environments. I deliver SPFx web parts, extensions and Form Customizers with React, TypeScript, Fluent UI and Node.js, alongside integrations with Microsoft Graph, .NET, Azure Functions and Power Platform. I create Power Apps applications, Power Automate workflows and PowerShell and PnP scripts, and contribute to client POCs, documentation and presentations. My involvement is increasingly extending into solution definition, feasibility analysis, technical reviews and applied AI initiatives involving Copilot, agents, reusable assets and accelerators.',
        items: [
          'SharePoint Online, SPFx, React & TypeScript',
          'Power Apps & Power Automate',
          'Microsoft Graph, .NET & Azure Functions',
          'PowerShell & PnP',
          'POCs, documentation & client communication',
          'Copilot, agents & accelerators under assessment'
        ]
      },
      {
        step: '02',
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
  caseStudies: {
    title: 'Solution Design & case studies.',
    description:
      'Scenarios and prototypes showing how I assess requirements, alternatives, security, governance and feasibility. Each status clearly separates implemented work from conceptual design.',
    items: [
      {
        title: 'Enterprise SharePoint Provisioning',
        category: 'Microsoft 365 · Governance · Automation',
        status: 'Design scenario',
        summary:
          'A reference design for standardising provisioning and lifecycle management across SharePoint Online collaboration spaces.',
        challenge:
          'Balance creation speed, permission control, traceability and maintainability without relying on manual processes that are difficult to scale.',
        decisions: [
          'A request and approval flow before provisioning.',
          'Entra ID groups and permissions defined by responsibility.',
          'Power Platform and PnP automation for repeatable patterns.',
          'Review, renewal and closure policies across the lifecycle.'
        ],
        evidence: 'An anonymised diagram and decision log are in preparation.'
      },
      {
        title: 'Enterprise People Directory',
        category: 'API Design · Scalability · Integration',
        status: 'Design scenario',
        summary:
          'A design case for an enterprise directory with a requirement of approximately 500,000 users and filtered search.',
        challenge:
          'Avoid bulk client-side loading and retain a useful search experience when scale makes pagination, contracts and performance core decisions.',
        decisions: [
          'Server-side pagination, filtering and sorting.',
          'Stable API contracts returning only the data required.',
          'Indexes, limits and caching strategy driven by measurement.',
          'Observability and load testing before setting thresholds.'
        ],
        evidence: 'A technical document and integration diagram are in preparation.'
      },
      {
        title: 'AI-powered Enterprise Knowledge',
        category: 'Copilot Studio · Applied AI · Security',
        status: 'Exploratory prototype',
        summary:
          'Assessment of an enterprise knowledge assistant focused on scope, sources, constraints and feasibility.',
        challenge:
          'Provide useful answers while retaining control over permissions, source quality, traceability and agent boundaries.',
        decisions: [
          'Bounded knowledge sources with source permissions respected.',
          'Explicit grounding, instructions and agent boundaries.',
          'Test cases covering quality, security and ungrounded answers.',
          'Feasibility gates before moving beyond a POC.'
        ],
        evidence: 'Prototype; anonymised public documentation is pending.'
      }
    ]
  },
  innovation: {
    title: 'Innovation & Applied AI.',
    description:
      'Initiatives through which I explore, validate and translate new Microsoft capabilities into use cases, prototypes and reusable assets, with their maturity clearly identified.',
    items: [
      {
        title: 'Copilot Studio Agents',
        status: 'Prototype',
        focus: 'Agents & use cases',
        contribution: 'Agent design, scope definition and assessment of scenarios where a conversational experience can create value.',
        scope: 'Demos and POCs; work still under validation is not presented as a delivered product.'
      },
      {
        title: 'Access to Power Platform Modernisation',
        status: 'Assessment',
        focus: 'Modernisation',
        contribution: 'Feasibility, data model, experience and automation assessment for moving legacy applications towards Power Platform capabilities.',
        scope: 'Design assessment; decisions depend on volume, licensing, security and integration constraints.'
      },
      {
        title: 'Microsoft 365 Knowledge Assistant',
        status: 'Prototype',
        focus: 'Enterprise knowledge',
        contribution: 'Exploration of assistants grounded in Microsoft 365 sources with attention to permissions, quality and response boundaries.',
        scope: 'Exploratory prototype with anonymised public documentation still pending.'
      },
      {
        title: 'Assets & Accelerators',
        status: 'In development',
        focus: 'Reuse',
        contribution: 'Reusable foundations, patterns and components intended to reduce repeated work and improve consistency across new solutions.',
        scope: 'Internal, evolving work; no confidential details or unverified savings are published.'
      },
      {
        title: 'GitHub Copilot in the SDLC',
        status: 'Applied practice',
        focus: 'Software lifecycle',
        contribution: 'Assessment of AI across analysis, implementation, review, documentation and testing with human validation and quality controls.',
        scope: 'A working and learning practice, not presented as a standalone product.'
      },
      {
        title: 'Microsoft Capability Watch',
        status: 'Ongoing',
        focus: 'Research & communication',
        contribution: 'Reviewing new capabilities, preparing demos and creating technical content that translates technology into understandable opportunities.',
        scope: 'Includes contributions to La Voz de Sogeti; public links are pending confirmation.'
      }
    ]
  },
  projects: {
    title: 'Selected technical projects.',
    description:
      'A selection of public projects showing my technical foundation across SharePoint, collaboration, integration and application design.',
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
  certifications: {
    title: 'Certifications & professional development.',
    description:
      'Earned credentials, internal development and future goals are shown separately to distinguish verified progress, current preparation and roadmap.',
    items: [
      {
        kind: 'earned',
        code: 'AZ-900',
        title: 'Microsoft Azure Fundamentals',
        issuer: 'Microsoft',
        status: 'Earned',
        date: '2024'
      },
      {
        kind: 'earned',
        code: 'PL-900',
        title: 'Microsoft Power Platform Fundamentals',
        issuer: 'Microsoft',
        status: 'Earned',
        date: '2024'
      },
      {
        kind: 'internal',
        code: 'L0',
        title: 'Aspiring Architect',
        issuer: 'Capgemini · Internal certification',
        status: 'Earned',
        date: '2026'
      },
      {
        kind: 'progress',
        code: 'SC-300',
        title: 'Microsoft Identity and Access Administrator',
        issuer: 'Microsoft',
        status: 'In preparation',
        date: 'Active professional development'
      },
      {
        kind: 'roadmap',
        code: '2027 ROADMAP',
        title: 'Microsoft 365 & AI',
        issuer: 'Specialised learning',
        status: 'Planned',
        date: '2027 roadmap'
      }
    ]
  },
  insights: {
    title: 'Technical knowledge shared and turned into better judgement.',
    description:
      'Knowledge sharing, documentation and continuous capability assessment are part of how I consolidate learning and support technology adoption.',
    items: [
      {
        label: 'Knowledge sharing',
        title: 'La Voz de Sogeti',
        copy: 'Technical articles and content covering Microsoft ecosystem updates and their practical application.',
        visibility: 'Internal content · public links to be confirmed'
      },
      {
        label: 'Research',
        title: 'Microsoft Capability Watch',
        copy: 'Reviewing new capabilities, assessing use cases and preparing demos to separate signal, maturity and opportunity.',
        visibility: 'Ongoing practice'
      },
      {
        label: 'Adoption',
        title: 'Documentation that travels with the solution',
        copy: 'Technical designs, functional documentation, user guides and presentations shaped for teams, clients and end users.',
        visibility: 'Professional delivery'
      }
    ]
  },
  contact: {
    title: 'Let’s connect around Microsoft 365, Power Platform and applied AI.',
    description:
      'I currently work as a SharePoint & Power Apps Developer at Sogeti. I combine Microsoft 365 and SharePoint delivery experience with growing involvement in solution design, Power Platform and applied AI initiatives. My next professional step is oriented towards progressively greater technical guidance and coordination responsibility.',
    availability: [
      'Microsoft 365 Solution Design',
      'SharePoint, SPFx & Power Platform',
      'Copilot Studio & AI agents',
      'Progression towards technical leadership'
    ],
    links: [
      {
        type: 'email',
        label: 'Email',
        value: 'regina.rguez.c@gmail.com',
        href: 'mailto:regina.rguez.c@gmail.com'
      },
      {
        type: 'resume',
        label: 'Resume',
        value: 'Request the latest version',
        href: 'mailto:regina.rguez.c@gmail.com?subject=Resume%20-%20Regina%20Rodriguez'
      },
      {
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'Regina Rodriguez',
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

export const portfolio = {
  en: portfolioEn,
  es: portfolioEs
};
