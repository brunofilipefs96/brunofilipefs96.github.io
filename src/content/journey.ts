import type { JourneyMilestone } from './types';

export const journey: JourneyMilestone[] = [
  {
    id: 'logicalis',
    map: { place: 'Logicalis', year: '2025' },
    period: 'Since Jan 2025',
    title: 'Software Engineer · Logicalis Portugal',
    kind: 'work',
    summary:
      "Where I am now. I work on Contact Center 360, a platform for enterprise clients, and build the customer-facing web applications and integrations around it, mostly in Java, Spring Boot and Angular. A lot of the work is connecting systems through communication workflows and building what individual clients need. I also look after deployment and automation: the pipelines, containers and Azure services that get releases out reliably. It's my first time responsible for things running in production for real clients, which has changed how carefully I think about reliability.",
    technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Docker', 'Kubernetes', 'Azure', 'Azure DevOps', 'Jenkins'],
    current: true,
  },
  {
    id: 'top-performance',
    map: { place: 'Top Performance', year: '2024' },
    period: 'Since 2024',
    title: 'Top Performance & Rehab',
    kind: 'project',
    summary:
      'The biggest thing I have built end to end: a full gym management platform with memberships, scheduling and an online store. I designed the database, built the back end and front end, automated jobs like membership expiry, and moved it from AWS onto a Linux server with its own domain. It is the project I am most proud of.',
    technologies: ['PHP', 'Laravel', 'PostgreSQL', 'JavaScript', 'AWS', 'Linux'],
    current: true,
  },
  {
    id: 'internship',
    map: { place: 'First Internship', year: '2024' },
    period: 'Sep–Nov 2024',
    title: 'Software Engineer Internship · Logicalis Portugal',
    kind: 'work',
    summary:
      'My first professional software role. I worked on a customer authentication system using Azure AI and voice recognition, and helped migrate an application from C# / .NET to Java / Spring Boot while building REST APIs and integrations. I also passed my Java and AWS Cloud Practitioner certifications around this time.',
    technologies: ['Java', 'Spring Boot', 'C#', '.NET', 'Azure', 'PostgreSQL', 'Docker', 'Git'],
  },
  {
    id: 'atec',
    map: { place: 'ATEC', year: '2023' },
    period: '2023–2024',
    title: 'ATEC · Academia de Formação',
    kind: 'education',
    summary:
      'Where I committed to software properly. A Level 5 specialist course in Information Systems Technologies and Programming, which I finished as Best Student with a Diploma of Distinction and Merit. It covered the fundamentals of software development: object-oriented programming, databases, web development and working in agile teams, mostly with PHP and Laravel, and C# and .NET.',
    technologies: ['PHP', 'Laravel', 'C#', '.NET', 'Databases', 'Agile'],
  },
  {
    id: 'learning-by-building',
    map: { place: 'Learning by Building', year: '2021' },
    period: '2021–2024',
    title: 'Learning by building',
    kind: 'project',
    summary:
      'At the time I was working in a completely different field. I started building games and small programs out of curiosity, from 2D platformers to arcade games. Tinkering slowly turned into a real passion, and that is what eventually pulled me towards software development.',
    technologies: ['Unity', 'C#', 'C++', 'Godot', 'GDScript'],
  },
  {
    id: 'gondomar',
    map: { place: 'Gondomar', year: '2012' },
    period: '2012–2015',
    title: 'Escola Secundária de Gondomar',
    kind: 'education',
    summary:
      'My first proper contact with programming, on a Level 4 technical course in Management and Programming of Computer Systems. This is where building software for a living first felt like a real option.',
    technologies: ['Programming fundamentals'],
  },
];
