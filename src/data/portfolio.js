import { credentialsEn } from './credentials.js';
import { projectsEn } from './projects.js';
import { portfolioEs } from './portfolio.es.js';

export const supportedLocales = ['en', 'es'];
export const defaultLocale = 'es';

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
      sceneLabel: 'Interactive network',
      sceneHint: 'Move the pointer and click to pin a path.'
    },
    sections: {
      about: 'Professional profile',
      skills: 'Capabilities'
    },
    experience: {
      eyebrow: 'Experience',
      remote: 'Remote'
    },
    caseStudies: {
      eyebrow: 'Case studies',
      businessCase: 'Anonymised enterprise case',
      prototype: 'Exploratory prototype',
      contribution: 'My technical contribution',
      flow: 'Solution flow',
      proposal: 'Proposed improvement',
      validation: 'Next validation step'
    },
    innovation: {
      eyebrow: 'Innovation & applied AI'
    },
    projects: {
      eyebrow: 'Technical projects',
      impactLabel: 'Technical decision',
      repositoryLabel: 'Repository',
      livePreviewLabel: 'View demo'
    },
    certifications: {
      eyebrow: 'Credentials'
    },
    insights: {
      eyebrow: 'Technical Insights'
    },
    contact: {
      eyebrow: 'Contact'
    }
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
    specialty: 'Modern Work + Applied AI',
    title: 'Microsoft 365 Solutions Developer',
    subtitle:
      'I specialise in Microsoft 365, Modern Work and SharePoint Online. Since 2022, I’ve designed, built and integrated enterprise solutions.',
    description:
      'I combine software engineering, automation, Azure services and applied AI. My work increasingly involves analysing requirements, making technical decisions, working directly with clients and guiding development teams.',
    primaryCta: { label: 'View case studies', href: '#case-studies' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
    pillars: [
      { id: 'work', title: 'Modern Work', description: 'Microsoft 365, SharePoint and modernisation' },
      { id: 'design', title: 'Solution Design', description: 'Analysis, technical design and trade-offs' },
      { id: 'engineering', title: 'Engineering & ALM', description: 'Development, integrations and code quality' },
      { id: 'azure', title: 'Azure & Automation', description: 'Cloud services, automation and provisioning' },
      { id: 'ai', title: 'Applied AI', description: 'Copilot, agents, innovation and accelerators' }
    ]
  },
  about: {
    title: 'How I work with clients and teams',
    paragraphs: [
      'Before recommending a technology, I ask who will use the solution, what information they need and who will maintain it. I use those answers to compare options and explain the trade-offs to the client.',
      'I work with the team on the decisions that have the biggest impact on development. I review code, test integrations where there’s uncertainty and document why we chose a particular approach.'
    ]
  },
  skills: {
    title: 'Technologies and engineering practices',
    groups: [
      {
        mark: 'AI',
        title: 'Applied AI',
        items: [
          'Copilot Studio', 'Microsoft 365 Copilot', 'GitHub Copilot',
          'AI Agents', 'Reusable Assets', 'Accelerators', 'POCs'
        ]
      },
      {
        mark: 'SD',
        title: 'Solution Design & Technical Leadership',
        items: [
          'Requirements Analysis', 'Feasibility Assessment', 'Technical Design', 'Technical Estimation',
          'Code Reviews', 'Client Communication', 'Technical Guidance'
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
          'Connectors', 'Process Automation', 'Site Provisioning'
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
    title: 'Professional experience',
    stages: [
      {
        company: 'Sogeti',
        period: 'Mar 2025 – Present',
        title: 'Power Platform & SharePoint Developer',
        items: [
          'I design and build Microsoft 365 solutions. I develop SPFx components for SharePoint Online and integrate them with Microsoft Graph, REST APIs, .NET services and Azure Functions.',
          'I build apps and workflows with Power Apps and Power Automate. I automate site provisioning and permissions with PnP PowerShell and Azure Automation runbooks, and deploy services to Azure Web Apps.',
          'I gather requirements with clients, estimate effort and assess options with architects. I guide other developers and contribute to initiatives involving Copilot Studio, Microsoft 365 Copilot and GitHub Copilot.'
        ]
      },
      {
        company: 'Hiberus',
        period: 'Oct 2022 – Mar 2025',
        title: 'SharePoint Developer',
        items: [
          'I administered SharePoint environments and helped migrate sites from SharePoint Server 2016 to SharePoint Online using ShareGate, SharePoint Migration Tool (SPMT) and PnP templates.',
          'I built SPFx components with React, TypeScript, PnPjs and Fluent UI, integrated REST APIs and .NET services, managed Active Directory permissions and automated processes with Power Automate and PowerShell.',
          'I used Azure DevOps for version control and task tracking. I reviewed code, tested changes before deployment, wrote documentation and resolved support requests.'
        ]
      }
    ]
  },
  caseStudies: {
    title: 'Technical decisions across three projects',
    items: [
      {
        title: 'Enterprise SharePoint Provisioning',
        challenge: 'Create SharePoint Online workspaces with prior approval and consistent permissions across sites.',
        contribution: 'I defined the provisioning workflow and estimated the effort. I designed the integration between approvals, automated site creation through Azure and permission assignments using security groups.',
        flow: [
          { icon: 'approval', text: 'Site request and approval' },
          { icon: 'automation', text: 'Provisioning through Azure' },
          { icon: 'access', text: 'SharePoint site with group permissions' }
        ],
        nextStep: 'Ask site owners to review access periodically and confirm whether their sites are still in use.'
      },
      {
        title: 'Enterprise People Directory',
        challenge: 'Search a directory of around 500,000 users without loading every profile into the browser.',
        contribution: 'I helped design the API contracts and integrate data sources. I worked with the team to define server-side filtering and pagination so the API would return only the requested page of results.',
        flow: [
          { icon: 'search', text: 'Search with filters' },
          { icon: 'api', text: 'Server-side filtering and pagination' },
          { icon: 'results', text: 'One page of profiles per request' }
        ],
        nextStep: 'Measure the latency of common queries under load before deciding which indexes or caches to add.'
      },
      {
        title: 'AI-powered Enterprise Knowledge',
        prototype: true,
        challenge: 'Answer questions about internal documents while respecting access permissions and citing sources.',
        contribution: 'I scoped the Microsoft 365 sources for a Copilot Studio prototype and defined how the agent should respond when the available documents don’t support an answer.',
        flow: [
          { icon: 'question', text: 'Question for the Copilot Studio agent' },
          { icon: 'sources', text: 'Search across permitted sources' },
          { icon: 'agent', text: 'Answer with references or notice of missing information' }
        ],
        nextStep: 'Repeat the same queries with different access levels and check whether the references support each answer.'
      }
    ]
  },
  innovation: {
    title: 'How I use AI in my day-to-day work',
    items: [
      {
        id: 'agents',
        status: 'Proofs of concept',
        title: 'Task-specific agents',
        contribution: 'I compare what Microsoft 365 Copilot can do on its own with what calls for a custom agent in Copilot Studio. I use demos to test the instructions and sources each task needs.'
      },
      {
        id: 'assets',
        status: 'In development',
        title: 'Reusable assets and accelerators',
        contribution: 'I turn recurring patterns from proofs of concept into components and templates the team can adapt for the next project.'
      },
      {
        id: 'development',
        status: 'In practice',
        title: 'GitHub Copilot',
        contribution: 'I use Copilot to explore implementation options, suggest test cases and draft documentation. I check the suggestions against the code and the requirements.'
      }
    ]
  },
  projects: projectsEn,
  certifications: credentialsEn,
  insights: {
    title: 'How I share technical knowledge',
    items: [
      {
        label: 'Writing',
        title: 'La Voz de Sogeti',
        copy: 'I write about new Microsoft capabilities and explain how teams might use them to solve common problems in enterprise projects.',
        visibility: 'Internal publication'
      },
      {
        label: 'Research',
        title: 'Microsoft Capability Watch',
        copy: 'I review new features and prepare demos to assess their usefulness, requirements and limitations before recommending them.',
        visibility: 'Ongoing research'
      },
      {
        label: 'Adoption',
        title: 'Documentation and guides',
        copy: 'I document decisions for the technical team and prepare guides and presentations to walk users through their day-to-day tasks.',
        visibility: 'Project materials'
      }
    ]
  },
  contact: {
    title: 'Let’s talk about your project',
    description: 'Email me or connect on LinkedIn to discuss a collaboration or a job opportunity.',
    availability: ['Remote work', 'Preference for English-speaking projects'],
    links: [
      {
        type: 'email',
        label: 'Email',
        value: 'regina.rguez.c@gmail.com',
        href: 'mailto:regina.rguez.c@gmail.com'
      },
      {
        type: 'resume',
        label: 'PDF · English',
        value: 'Download CV',
        href: '/cv/curriculum-m365-developer-regina-rodriguez-EN.pdf'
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

export const portfolio = {
  en: portfolioEn,
  es: portfolioEs
};
