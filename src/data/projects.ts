export type ProjectKind = 'experience' | 'product' | 'software' | 'video' | 'project';
export type Discipline = 'software' | 'embedded';

export interface Project {
  /** Used as the card's anchor, e.g. #hostelfind */
  id: string;
  title: string;
  /** Decides the card layout: see ProjectCard.tsx */
  kind: ProjectKind;
  category: string;
  discipline: Discipline;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  logo?: string;
  role?: string;
  period?: string;
  /** Another project on this page that this one belongs to, or produced */
  related?: { label: string; title: string; id: string };
  /** Leave out when there is nothing public to open */
  action?: { label: string; href: string };
}

// Newest first. The page shows projects in this order.
export const projects: Project[] = [
  {
    id: 'cemak',
    title: 'CEMAK Technologies Limited',
    kind: 'experience',
    category: 'Professional experience',
    discipline: 'software',
    role: 'Secretary / Co-Director',
    period: 'March 2026 to present',
    description:
      'Serving as Secretary and Co-Director of a Ugandan technology company, contributing to software development, digital innovation and the delivery of practical technology solutions.',
    tags: ['Leadership', 'Software development', 'Digital innovation'],
    image: '/projects/cemak-logo.webp',
    imageAlt: 'CEMAK Technologies logo',
    related: { label: 'Product:', title: 'HostelFind', id: 'hostelfind' },
    action: { label: 'Visit company', href: 'https://cemaktechnologies.com/' },
  },
  {
    id: 'hostelfind',
    title: 'HostelFind',
    kind: 'product',
    category: 'Software product',
    discipline: 'software',
    description:
      'A digital platform that simplifies hostel discovery, connecting students with suitable accommodation near their campus through a streamlined online search.',
    tags: ['Web platform', 'Student accommodation', 'Search'],
    image: '/projects/hostelfind.webp',
    imageAlt: 'HostelFind home page with the headline "Find your hostel. Next to your campus."',
    logo: '/projects/hostelfind-logo.webp',
    related: { label: 'Developed under', title: 'CEMAK Technologies', id: 'cemak' },
    action: { label: 'Visit HostelFind', href: 'https://hostelfinding.com/' },
  },
  {
    id: 'ashaba-music',
    title: 'Ashaba Music',
    kind: 'software',
    category: 'Software development',
    discipline: 'software',
    description:
      'A digital music platform giving Ugandan recording artist Ashaba Music an online home for music and merchandise. I contribute to its development and digital infrastructure.',
    tags: ['React', 'NestJS', 'PostgreSQL'],
    image: '/projects/ashaba-music.webp',
    imageAlt: 'Ashaba Music home page introducing the artist',
    logo: '/projects/ashaba-logo.webp',
    action: { label: 'Visit Ashaba Music', href: 'https://ashabamusicug.com/' },
  },
  {
    id: 'internship',
    title: 'Internship Experience',
    kind: 'video',
    category: 'Video',
    discipline: 'embedded',
    role: 'Embedded Systems Intern, Lwera Electronics and Semi-Conductors',
    description:
      'What I learned, built and experienced as an embedded systems intern: designing schematics and PCBs, reading datasheets, soldering SMD components and seeing how electronic systems are actually put together.',
    tags: ['Schematics', 'PCB design', 'SMD soldering'],
    image: '/projects/internship.webp',
    imageAlt: 'Video thumbnail: Embedded Systems Intern Experience at Lwera Electronics and Semi Conductors',
    action: { label: 'Watch Video', href: 'https://youtu.be/lnQAVUBH5yI' },
  },
  {
    id: 'typing-game',
    title: 'Typing Game',
    kind: 'project',
    category: 'Web app',
    discipline: 'software',
    description: 'This game helps beginner developers learn how to type faster.',
    tags: ['Vue', 'Vite'],
    image: '/typing_game.webp',
    imageAlt: 'Typing Quest game screen with score, level and leaderboard',
    action: { label: 'Play the game', href: 'https://ucu-typing-game.netlify.app/' },
  },
  {
    id: 'eden-botanical-garden',
    title: 'Eden Botanical Garden',
    kind: 'project',
    category: 'E-commerce',
    discipline: 'software',
    description: 'An e-commerce website for selling plants with plant guides.',
    tags: ['Website', 'Online store'],
    image: '/EBG.webp',
    imageAlt: 'Eden Botanical Gardens home page with a plant search box',
    action: { label: 'View code', href: 'https://github.com/Mirembe-Peace/Eden_Botanical_Gardens' },
  },
  {
    id: 'ac-3000',
    title: 'AC_3000',
    kind: 'project',
    category: 'Embedded system',
    discipline: 'embedded',
    description:
      'A smart air cooling system that automatically adjusts the fan speed according to the room temperature.',
    tags: ['Microcontroller', 'Temperature sensing'],
    image: '/AC_3000.webp',
    imageAlt: '3D model of the AC 3000 cooling unit',
    action: { label: 'View on GitHub', href: 'https://github.com/Mirembe-Peace/AC_3000' },
  },
  {
    id: 'virtual-tour',
    title: 'Immersive Virtual Tour',
    kind: 'project',
    category: 'Interactive 3D',
    discipline: 'software',
    description: 'An interactive virtual tour of a cultural museum made with Three.js and Blender models.',
    tags: ['Three.js', 'Blender'],
    image: '/art_archive.webp',
    imageAlt: 'Inside the virtual museum, with exhibits along a white hallway',
    action: { label: 'Take the tour', href: 'https://virtual.pearlrhythmfoundation.org/' },
  },
  {
    id: 'score-board',
    title: 'Score-board',
    kind: 'project',
    category: 'Embedded system',
    discipline: 'embedded',
    description: 'Digital score-board with computer vision to keep track of university games.',
    tags: ['LED matrix', 'Computer vision'],
    image: '/score_board.webp',
    imageAlt: '3D model of the LED score-board',
  },
  {
    id: 'pink-planner',
    title: 'Pink_Planner',
    kind: 'project',
    category: 'Application',
    discipline: 'software',
    description: 'An aesthetic application that handles planning, scheduling and uses AI to manage budgets.',
    tags: ['Planning', 'AI budgeting'],
    image: '/pink_planner.webp',
    imageAlt: 'Pink Planner screens for monthly, weekly, daily, budget and assignment planning',
    action: { label: 'View code', href: 'https://github.com/Mirembe-Peace/pink_planner' },
  },
];
