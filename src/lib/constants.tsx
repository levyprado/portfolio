import type { Route } from 'next'

export type NavLink = {
  href: Route
  label: string
}

export const navLinks: NavLink[] = [
  {
    href: '/',
    label: 'Home',
  },
  {
    href: '/about',
    label: 'About',
  },
  {
    href: '/work',
    label: 'Work',
  },
  {
    href: '/contact',
    label: 'Contact',
  },
]

export type Project = {
  title: string
  description: string
  stack: string[]
  linkHref: Route
}

export const projects: Project[] = [
  {
    title: 'Z - Social Media',
    description: 'A social media application inspired by X.',
    stack: ['Tanstack Router', 'TypeScript', 'Better Auth', 'Tanstack Query'],
    linkHref: '/',
  },
  {
    title: 'Benta 925',
    description:
      'An ecommerce and management platform built on demand for a jewelry business.',
    stack: ['Node.js', 'Express', 'TypeScript', 'React', 'Tanstack Router'],
    linkHref: '/',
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
    linkHref: '/',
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
