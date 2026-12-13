import type { JourneyMilestone, RoadMapData } from './types';

export const journey: JourneyMilestone[] = [
  {
    id: 'logicalis',
    period: 'Since Jan 2025',
    title: 'Software Engineer · Logicalis Portugal',
    kind: 'work',
    summary:
      "Where I am now. I work on both internal and client-facing projects, across the back end and the front end, mostly in Java, Spring Boot, Angular and TypeScript. Beyond writing code, I take part in technical discussions, solution design and effort estimation, join meetings with clients and work with different stakeholders to turn what they need into something that actually works. I have a lot of autonomy and responsibility here, including systems running in production for real clients, which has changed how carefully I think about reliability. I also look after deployment and automation with Docker, Kubernetes and Azure DevOps, and I've been bringing AI into my everyday workflow to solve problems in new ways and work more efficiently.",
    technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Docker', 'Kubernetes', 'Azure', 'Azure DevOps', 'Jenkins'],
    current: true,
  },
  {
    id: 'top-performance',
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
    period: 'Sep–Nov 2024',
    title: 'Software Engineer Internship · Logicalis Portugal',
    kind: 'work',
    summary:
      'My first professional software role. I worked on a customer authentication system using Azure AI and voice recognition, and helped migrate an application from C# / .NET to Java / Spring Boot while building REST APIs and integrations. I also passed my Java and AWS Cloud Practitioner certifications around this time.',
    technologies: ['Java', 'Spring Boot', 'C#', '.NET', 'Azure', 'PostgreSQL', 'Docker', 'Git'],
  },
  {
    id: 'atec',
    period: '2023–2024',
    title: 'ATEC · Academia de Formação',
    subtitle: 'Specialist in Information Systems Technologies and Programming (Level 5)',
    award: 'Awarded "Best Student" (Diploma of Distinction and Merit)',
    kind: 'education',
    summary:
      'Where I committed to software properly. A Level 5 specialist course in Information Systems Technologies and Programming, which I finished as Best Student with a Diploma of Distinction and Merit. It covered the fundamentals of software development: object-oriented programming, databases, web development and working in agile teams, mostly with PHP and Laravel, and C# and .NET.',
    technologies: ['PHP', 'Laravel', 'C#', '.NET', 'Databases', 'Agile'],
  },
  {
    id: 'learning-by-building',
    period: '2021–2024',
    title: 'Learning by building',
    kind: 'project',
    summary:
      'At the time I was working in a completely different field. I started building games and small programs out of curiosity, from 2D platformers to arcade games. Tinkering slowly turned into a real passion, and that is what eventually pulled me towards software development.',
    technologies: ['Unity', 'C#', 'C++', 'Godot', 'GDScript'],
  },
  {
    id: 'gondomar',
    period: '2012–2015',
    title: 'Escola Secundária de Gondomar',
    subtitle: 'Technical Course (Level 4) · Management and Programming of Computer Systems',
    kind: 'education',
    summary:
      'My first proper contact with programming, on a Level 4 technical course in Management and Programming of Computer Systems. This is where building software for a living first felt like a real option.',
    technologies: ['Programming fundamentals'],
  },
];

/** The illustrated road map above the list: the main road and one side path. */
export const roadMap: RoadMapData = {
  stops: [
    {
      id: 'gondomar',
      icon: 'school',
      title: 'Technical Course (Level 4)',
      place: 'Escola Secundária de Gondomar',
      years: '2012–2015',
    },
    {
      id: 'learning-by-building',
      icon: 'forge',
      title: 'Learning by Building',
      place: 'Games and small programs',
      years: '2021–2024',
    },
    {
      id: 'atec',
      icon: 'tower',
      title: 'Specialist in Information Systems Technologies and Programming (Level 5)',
      place: 'ATEC',
      years: '2023–2024',
      award: 'Best Student',
    },
    {
      id: 'logicalis',
      icon: 'treasure',
      title: 'Logicalis Portugal',
      place: 'Software Engineer',
      years: 'Since Jan 2025',
      here: true,
    },
  ],
  branch: {
    id: 'top-performance',
    from: 'atec',
    icon: 'banner',
    title: 'Top Performance & Rehab',
    place: 'Built it, and I still maintain it',
    years: 'Since 2024',
  },
};
