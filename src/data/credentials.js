const items = [
  { kind: 'earned', code: 'AZ-900', title: 'Microsoft Azure Fundamentals', year: 2024 },
  { kind: 'earned', code: 'PL-900', title: 'Microsoft Power Platform Fundamentals', year: 2024 },
  { kind: 'internal', code: 'L0', title: 'Aspiring Architect', issuer: 'Capgemini', year: 2026 },
  {
    kind: 'progress',
    code: 'SC-300',
    title: 'Microsoft Identity and Access Administrator',
    year: 2027
  },
  {
    kind: 'progress',
    code: 'AB-650',
    title: 'Microsoft 365 and AI Services Administrator Associate',
    year: 2027
  }
];

export const credentialsEs = {
  title: 'Certificaciones y formación',
  items,
  status: {
    earned: 'Obtenida',
    internal: 'Acreditación interna',
    progress: 'En preparación'
  },
  target: 'Objetivo',
  education: {
    title: 'Formación técnica',
    school: 'Ilerna FP Online',
    diplomas: [
      { title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)', dates: '2023–2025' },
      { title: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)', dates: '2020–2023' }
    ]
  },
  coursesTitle: 'Cursos complementarios',
  courses: [
    { title: 'Héroes y Heroínas Digitales Frontend', details: 'Hiberus University · 2022 · 304 h' },
    { title: 'Testing', details: 'Escuela de Organización Industrial · 2022 · 124 h' },
    { title: 'Programación y Diseño Web Front-end', details: 'Escuela de Organización Industrial · 2022 · 380,5 h' },
    { title: 'Internet de las Cosas', details: 'Escuela de Organización Industrial · 2021 · 188 h' }
  ]
};

export const credentialsEn = {
  title: 'Certifications and education',
  items,
  status: {
    earned: 'Earned',
    internal: 'Internal accreditation',
    progress: 'In preparation'
  },
  target: 'Target',
  education: {
    title: 'Technical education',
    school: 'Ilerna FP Online',
    diplomas: [
      { title: 'Higher VET Diploma in Multiplatform Application Development (DAM)', dates: '2023–2025' },
      { title: 'Higher VET Diploma in Web Application Development (DAW)', dates: '2020–2023' }
    ]
  },
  coursesTitle: 'Additional courses',
  courses: [
    { title: 'Héroes y Heroínas Digitales Frontend', details: 'Hiberus University · 2022 · 304 h' },
    { title: 'Testing', details: 'Escuela de Organización Industrial · 2022 · 124 h' },
    { title: 'Front-end Web Programming and Design', details: 'Escuela de Organización Industrial · 2022 · 380.5 h' },
    { title: 'Internet of Things', details: 'Escuela de Organización Industrial · 2021 · 188 h' }
  ]
};
