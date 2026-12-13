import type { StackGroup } from './types';

export const stackGroups: StackGroup[] = [
  {
    id: 'backend',
    name: 'Backend',
    items: ['Java', 'Spring Boot', 'REST APIs', 'PHP', 'Laravel'],
    usage:
      'Where I spend most of my time. At Logicalis Portugal I build and maintain backend services in Java and Spring Boot: REST APIs and integrations for internal and client projects. During my internship I helped migrate an application from C# / .NET to Java / Spring Boot. For Top Performance & Rehab I built the whole back end in PHP with Laravel.',
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    usage:
      'At Logicalis Portugal I build frontends in Angular and TypeScript for internal and client projects. On Top Performance & Rehab I wrote the dynamic parts of the frontend in JavaScript, and I took the full Angular course to get better at it.',
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps',
    items: ['Azure', 'Docker', 'Kubernetes', 'Azure DevOps', 'Jenkins', 'CI/CD'],
    usage:
      'A big part of my day at Logicalis Portugal. I work with Azure, build and maintain CI/CD pipelines with Azure DevOps (YAML) and Jenkins, and use Docker and Kubernetes to run services reliably across environments.',
    connections: [{ label: 'Logicalis Portugal', href: '#journey' }],
  },
  {
    id: 'databases-tools',
    name: 'Databases & Tools',
    items: ['PostgreSQL', 'SQL Server', 'Git', 'Claude Code'],
    usage:
      'I designed and structured the PostgreSQL database behind Top Performance & Rehab, and I work with PostgreSQL and SQL Server across my professional projects. Git is with me every day, and Claude Code is part of my workflow: I use AI to explore new approaches to problems and make everyday development more efficient.',
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
];
