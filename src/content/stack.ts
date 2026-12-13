import type { StackGroup } from './types';

export const stackGroups: StackGroup[] = [
  {
    id: 'backend',
    name: 'Backend',
    items: ['Java', 'Spring Boot', 'PHP', 'Laravel'],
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
    items: ['Angular', 'TypeScript', 'JavaScript'],
    usage:
      "At Logicalis Portugal I build frontends in Angular and TypeScript for internal and client projects. On Top Performance & Rehab I wrote the dynamic parts of the frontend in JavaScript, and I took the full Angular course to get better at it.",
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    items: ['Azure', 'AWS'],
    usage:
      'I work with Azure at Logicalis Portugal, including the authentication system I helped build on Azure AI during my internship. I first deployed Top Performance & Rehab on AWS before moving it to my own server, and I hold the AWS Certified Cloud Practitioner certification.',
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'Azure DevOps', 'CI/CD'],
    usage:
      'A big part of my day at Logicalis Portugal. I build and maintain CI/CD pipelines with Azure DevOps (YAML) and Jenkins, and use Docker and Kubernetes to run services reliably across environments.',
    connections: [{ label: 'Logicalis Portugal', href: '#journey' }],
  },
  {
    id: 'databases',
    name: 'Databases',
    items: ['PostgreSQL', 'SQL Server'],
    usage:
      'I designed and structured the PostgreSQL database behind Top Performance & Rehab, and I work with PostgreSQL and SQL Server across my professional projects.',
    connections: [
      { label: 'Top Performance & Rehab', href: '#top-performance-gym' },
      { label: 'Logicalis Portugal', href: '#journey' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    items: ['Git', 'Linux', 'Windows', 'NGINX'],
    usage:
      'The everyday tools: Git for version control, Linux and Windows as my working environments (Linux for the servers I deploy to, including the one running Top Performance & Rehab), and NGINX to serve and route the apps I deploy.',
    connections: [{ label: 'Top Performance & Rehab', href: '#top-performance-gym' }],
  },
];
