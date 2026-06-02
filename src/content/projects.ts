import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'top-performance-gym',
    title: 'Top Performance & Rehab',
    tier: 'flagship',
    category: 'Product',
    domain: 'Gym management & online store',
    year: 'Since 2024',
    status: 'Live',
    summary:
      'A gym management platform with class scheduling and bookings, an online store, and separate areas for clients, administrators, personal trainers and staff.',
    roles: ['Full Stack Developer', 'Product Owner', 'Project coordination'],
    stack: ['PHP', 'Laravel', 'PostgreSQL', 'JavaScript'],
    image: '/Assets/Images/project9.jpg',
    imageAlt: 'Top Performance & Rehab gym management platform',
    links: [
      {
        label: 'Visit the live site',
        href: 'https://topperformancerehab.pt/',
        kind: 'live',
        external: true,
      },
    ],
    detail: {
      overview:
        'This is the project I have put the most into. It is a gym management platform built around memberships, class scheduling and bookings, with an online store and separate areas for clients, administrators, personal trainers and staff. We built it as a small team. My part spanned the full stack, but also the product decisions, coordinating the work, and planning the architecture, database and role-based access the rest of it sits on.',
      whatIBuilt: [
        'Class scheduling and bookings, memberships, and an online store in one platform.',
        'Separate areas and role-based access for clients, administrators, personal trainers and staff.',
        'Automated jobs like membership expiry and user notifications.',
        'The architecture, database design and permissions model the platform is built on.',
      ],
      architecture: {
        description:
          'A server-rendered Laravel application backed by PostgreSQL. Access is organised around user roles, and the online store runs inside the same application rather than as a separate service.',
        layers: [
          {
            label: 'Users & roles',
            nodes: [
              { label: 'Clients', kind: 'role' },
              { label: 'Administrators', kind: 'role' },
              { label: 'Personal trainers', kind: 'role' },
              { label: 'External staff', kind: 'role' },
            ],
          },
          {
            label: 'Application (Laravel + JavaScript)',
            nodes: [
              { label: 'Client area', kind: 'app' },
              { label: 'Administration', kind: 'app' },
              { label: 'Trainer area', kind: 'app' },
              { label: 'Online store', kind: 'app' },
              { label: 'Role-based auth', kind: 'service' },
            ],
          },
          {
            label: 'Data (PostgreSQL)',
            nodes: [{ label: 'Relational database', kind: 'data' }],
          },
        ],
      },
      challenges: [
        'Coordinating the work across a small team while also gathering requirements and making the product calls.',
        'Designing role-based access so each kind of user only sees and does what it should, with the permissions and security that implies.',
        'Modelling members, classes, bookings and store data together in one relational schema.',
        'Making database decisions I knew we would have to live with long-term, and weighing those technical calls against product priorities.',
      ],
      lessons: [
        'Getting the architecture and database design right early made everything built on top of them simpler.',
        'Permissions and a clear role model are far easier to design up front than to bolt on later.',
        'Thinking about scale before you need it pays off, even on a smaller project.',
        'Running and maintaining a live system teaches you things a finished project never does.',
      ],
      note: {
        label: 'Wearing a lot of hats',
        body: "In a small team, I ended up wearing a few different hats: contributing as a Full Stack Developer, helping shape product decisions, coordinating work, and taking part in architecture planning. The biggest challenge was balancing those responsibilities while keeping the project moving forward. I'm particularly proud of how the role-based structure and permissions model have scaled as the platform evolved. Looking back, one thing this project reinforced is just how valuable it is to invest time in architecture, database design and access control early, because so many later decisions build on those foundations.",
      },
    },
  },
  {
    slug: 'super-space-trip',
    title: 'Super Space Trip',
    tier: 'lab',
    category: 'Lab',
    domain: '2D mobile platform game',
    year: '2021–2023',
    status: 'Source available',
    summary:
      'A 2D mobile platform game where a robot collects resources to repair its ship and escape the planet.',
    roles: ['Project Manager', 'Full Stack Developer'],
    stack: ['Unity', 'C#'],
    tags: ['game', 'mobile', 'learning'],
    image: '/Assets/Images/project1.png',
    imageAlt: 'Super Space Trip 2D platform game',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/brunofilipefs96/Super-Space-Trip',
        kind: 'repo',
        external: true,
      },
    ],
  },
  {
    slug: 'guess-the-pokemon',
    title: 'Guess The Pokémon',
    tier: 'lab',
    category: 'Lab',
    domain: 'Browser game',
    year: '2024',
    status: 'Playable',
    summary:
      'A small browser game that asks you to identify Pokémon by typing the name, built with plain web technologies.',
    roles: ['Full Stack Developer'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    tags: ['game', 'browser', 'for fun'],
    image: '/Assets/Images/project7.png',
    imageAlt: 'Guess The Pokémon web game',
    links: [
      {
        label: 'Play it',
        href: 'https://brunofilipefs96.github.io/Guess-The-Pokemon',
        kind: 'demo',
        external: true,
      },
      {
        label: 'View on GitHub',
        href: 'https://github.com/brunofilipefs96/Guess-The-Pokemon',
        kind: 'repo',
        external: true,
      },
    ],
  },
  {
    slug: 'orange-reef-adventure',
    title: 'Orange Reef Adventure',
    tier: 'lab',
    category: 'Lab',
    domain: '2D mobile arcade game',
    year: '2023',
    status: 'Prototype',
    summary:
      'A 2D mobile arcade game where you control an orange creature in the ocean and try to survive as long as you can.',
    roles: ['Project Manager', 'Full Stack Developer'],
    stack: ['Godot', 'GDScript'],
    tags: ['game', 'mobile', 'prototype'],
    image: '/Assets/Images/project2.png',
    imageAlt: 'Orange Reef Adventure 2D arcade game',
    links: [],
  },
];

export const flagshipProject = projects.find((p) => p.tier === 'flagship');
export const labProjects = projects.filter((p) => p.tier === 'lab');
export const documentedSystems = projects.filter((p) => p.detail);
