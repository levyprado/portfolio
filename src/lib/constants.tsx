export const navLinks = [
  {
    href: '/' as const,
    label: 'Home',
  },
  {
    href: '/about' as const,
    label: 'About',
  },
  {
    href: '/work' as const,
    label: 'Work',
  },
  {
    href: '/contact' as const,
    label: 'Contact',
  },
]

export const projects = [
  {
    title: 'Z - Social Media',
    description: 'A social media application inspired by X.',
    stack: ['Tanstack Router', 'TypeScript', 'Better Auth', 'Tanstack Query'],
    linkHref: '/' as const,
  },
  {
    title: 'Benta 925',
    description:
      'An ecommerce and management platform built on demand for a jewelry business.',
    stack: ['Node.js', 'Express', 'TypeScript', 'React', 'Tanstack Router'],
    linkHref: '/' as const,
  },
  {
    title: 'Bugless',
    description:
      'An AI Agent that handles code review, refactoring and GitHub PR reviews. Available as CLI and GitHub app.',
    stack: [
      'Node.js',
      'Express',
      'Gemini API',
      'TypeScript',
      'Next.js',
      'Motion',
    ],
    linkHref: '/' as const,
  },
]

export const techStack = [
  'TypeScript',
  'React',
  'Next.js',
  'TanStack Query',
  'TanStack Router',
  'Node.js',
  'Bun',
  'Hono',
  'PostgreSQL',
  'Drizzle',
  'Prisma',
  'Tailwind',
  'Express',
  'MySQL',
  'Motion',
  'Python',
]
