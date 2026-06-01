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
    roles: ['Project Manager', 'Full Stack Developer'],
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
        'This is the project I have put the most into. It is a gym management platform built around memberships, class scheduling and bookings, with an online store and separate areas for clients, administrators, personal trainers and staff. I took it through the whole build, from working out what each role needed to shipping it.',
      whatIBuilt: [
        'Class scheduling and bookings, memberships, and an online store in one platform.',
        'Separate areas and role-based access for clients, administrators, personal trainers and staff.',
        'Automated jobs like membership expiry and user notifications.',
        'The full application, from planning and architecture through to implementation and delivery.',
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
        'Designing one system that works for four very different kinds of users without confusing any of them.',
        'Modelling members, classes, bookings and store data together in a single relational schema.',
        'Coordinating the development work while acting as Product Owner and Scrum Master: managing requirements, planning the work, and making the technical decisions.',
      ],
      lessons: [
        'Getting the data model and the roles right early made everything else simpler.',
        'Building for real users keeps you honest about what actually matters.',
        'Running and maintaining a live system teaches you things a finished project never does.',
      ],
      note: {
        label: 'Wearing two hats',
        body: "Being both the project manager and the developer was the hardest part, and probably the most useful. I'm proud that the role-based structure has held up as the platform grew. If I started over, I'd spend even longer on the database design first, because almost every decision afterwards traced back to it.",
      },
    },
  },
  {
    slug: 'melrescar',
    title: 'MelresCar',
    tier: 'selected',
    category: 'Engineering',
    domain: 'Vehicle rental management',
    year: '2024',
    status: 'Source available',
    summary:
      'A desktop application for managing vehicle rentals across cars, trucks, vans and motorcycles.',
    roles: ['Project Manager', 'Back-End Developer'],
    stack: ['C#', 'Windows Forms'],
    image: '/Assets/Images/project5.png',
    imageAlt: 'MelresCar vehicle rental management application',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/brunofilipefs96/MelresCar',
        kind: 'repo',
        external: true,
      },
    ],
    detail: {
      overview:
        'A desktop application for managing vehicle rentals across several vehicle types: cars, trucks, vans and motorcycles. I focused on the back end, modelling the domain and the business logic that keeps a rental consistent, with a Windows Forms interface on top.',
      architecture: {
        description:
          'A standard desktop setup: a Windows Forms interface on top of C# domain logic, with a data layer behind it.',
        layers: [
          {
            label: 'Interface',
            nodes: [{ label: 'Windows Forms UI', kind: 'app' }],
          },
          {
            label: 'Logic (C#)',
            nodes: [
              { label: 'Vehicle types', kind: 'app' },
              { label: 'Rental logic', kind: 'app' },
              { label: 'Customer handling', kind: 'app' },
            ],
          },
          {
            label: 'Data',
            nodes: [{ label: 'Persistence layer', kind: 'data' }],
          },
        ],
      },
      note: {
        label: 'What stuck with me',
        body: "I treated this like a real domain rather than a toy: modelling cars, trucks, vans and motorcycles without copy-pasting logic for each type. Getting the class hierarchy right early kept it clean, and it's where I picked up the habit of keeping the UI well away from the business logic.",
      },
    },
  },
  {
    slug: 'aeromills',
    title: 'AeroMills',
    tier: 'selected',
    category: 'Engineering',
    domain: 'Aircraft rental management',
    year: '2024',
    status: 'Source available',
    summary:
      'An application for managing aircraft rentals: bookings, customer details and rental history.',
    roles: ['Project Manager', 'Back-End Developer'],
    stack: ['C++'],
    image: '/Assets/Images/project4.png',
    imageAlt: 'AeroMills aircraft rental management application',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/brunofilipefs96/Aeromills',
        kind: 'repo',
        external: true,
      },
    ],
    detail: {
      overview:
        'An application for managing aircraft rentals, covering bookings, customer information and rental history. Written in C++, this is where I worked closest to the fundamentals, building the data structures and logic myself instead of leaning on a framework.',
      whatIBuilt: [
        'The booking flow and the logic that tracks rental history.',
        'Customer information handling.',
        'The data structures underneath it all, in C++.',
      ],
      architecture: {
        description:
          'A C++ application where the core logic and data structures for bookings, customers and history are built directly, with no framework in between.',
        layers: [
          {
            label: 'Application (C++)',
            nodes: [
              { label: 'Bookings', kind: 'app' },
              { label: 'Customers', kind: 'app' },
              { label: 'Rental history', kind: 'app' },
            ],
          },
          {
            label: 'Core',
            nodes: [{ label: 'Custom data structures', kind: 'data' }],
          },
        ],
      },
      challenges: [
        'Designing data structures for bookings and history without a framework doing it for me.',
        'Managing memory and ownership carefully in C++.',
      ],
      note: {
        label: 'Looking back',
        body: "Doing this in plain C++ was humbling. Building the data structures by hand made me appreciate everything a framework usually does for you, and that has stuck with me every time I reach for one now.",
      },
    },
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
];

export const flagshipProject = projects.find((p) => p.tier === 'flagship');
export const labProjects = projects.filter((p) => p.tier === 'lab');
export const documentedSystems = projects.filter((p) => p.detail);
