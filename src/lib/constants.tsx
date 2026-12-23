import type { Route } from 'next'

export const OPEN_TO_WORK = false
export const BASE_URL = 'https://levyprado.dev'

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
    href: '/contact',
    label: 'Contact',
  },
]

type ProjectLink = {
  label: string
  href: string
  type: 'github' | 'live'
}

export type Project = {
  // Basic
  id: string
  title: string
  tagline: string
  description: string

  // Media
  gifPreview: {
    mobile: string
    desktop: string
  }
  detailedImages: string[]

  // Tech details
  stack: string[]

  // Links
  detailsHref: Route
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: 'z',
    title: 'Z - Social Media',
    tagline:
      'A social media application inspired by X. Built solo, full-stack.',
    description:
      'Z is a full-stack social media platform replicating core X functionality with modern web technologies. Built with Bun, Hono, and React, it features secure authentication via Better Auth (email/password and GitHub OAuth), real-time social interactions including posts, likes, and nested reply threads, and a robust follow system. The platform offers a dual-feed experience (All/Following), infinite scroll, and responsive design across all devices.',
    gifPreview: {
      desktop: '/projects/z/videos/desktop.webm',
      mobile: '/projects/z/videos/mobile.webm',
    },
    detailedImages: [
      '/projects/z/images/screenshot-1.png',
      '/projects/z/images/screenshot-2.png',
      '/projects/z/images/screenshot-3.png',
      '/projects/z/images/screenshot-4.png',
    ],
    stack: [
      'TypeScript',
      'React',
      'Tanstack Router',
      'Tanstack Query',
      'Hono',
      'Postgres',
      'Better Auth',
      'Drizzle',
      'Zod',
    ],
    detailsHref: '/work/z' as Route,
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/levyprado/z-social-media',
        type: 'github',
      },
    ],
  },
  {
    id: 'socratic',
    title: 'Socratic dev',
    tagline:
      'An AI tutor that never gives you the answer. It questions you until you find it.',
    description:
      'Socratic dev is a Socratic programming tutor. Instead of generating solutions, the AI asks questions and nudges learners toward the answer themselves, across two tracks: live coding challenges in a Monaco editor with hidden tests running in an isolated sandbox, and system design challenges on an Excalidraw canvas, where Claude analyzes the architecture diagram via vision and interrogates every decision. Built with Claude Code as the primary development tool, on Next.js 16 with Server Actions and Supabase for auth and data.',
    gifPreview: {
      desktop: '/projects/socratic/videos/desktop.webm',
      mobile: '/projects/socratic/videos/mobile.webm',
    },
    detailedImages: [
      '/projects/socratic/images/screenshot-1.png',
      '/projects/socratic/images/screenshot-2.png',
      '/projects/socratic/images/screenshot-3.png',
      '/projects/socratic/images/screenshot-4.png',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Claude API',
      'Claude Code',
    ],
    detailsHref: '/work/socratic' as Route,
    links: [
      {
        label: 'Live',
        href: 'https://labs.borderlesscoding.com/socratic-dev',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ProgramadoresSemPatria/HB01-2026_socratic-dev',
        type: 'github',
      },
    ],
  },
  {
    id: 'benta925',
    title: 'Benta 925',
    tagline: 'Modern e-commerce for local jewelry business, simplified.',
    description:
      'Benta 925 is a full-stack e-commerce platform built for a Brazilian silver jewelry business. It features a modern product catalog with WhatsApp-based checkout that sends pre-filled order details directly to the shop owner. The application includes a secure admin panel for managing products, categories, options, and tracking sales manually through a dedicated ledger, providing a practical solution tailored to small business needs.',
    gifPreview: {
      desktop: '/projects/benta925/videos/desktop.webm',
      mobile: '/projects/benta925/videos/mobile.webm',
    },
    detailedImages: [
      '/projects/benta925/images/screenshot-1.png',
      '/projects/benta925/images/screenshot-2.png',
      '/projects/benta925/images/screenshot-3.png',
      '/projects/benta925/images/screenshot-4.png',
    ],
    stack: [
      'React',
      'TypeScript',
      'Tanstack Router',
      'Node.js',
      'Express',
      'Postgres',
      'Prisma',
    ],
    detailsHref: '/work/benta925' as Route,
    links: [
      {
        label: 'Live',
        href: 'https://benta925.netlify.app',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/levyprado/benta925',
        type: 'github',
      },
    ],
  },
  {
    id: 'bugless',
    title: 'Bugless',
    tagline: 'AI-powered code review agent. CLI tool + GitHub app integration.',
    description:
      'Bugless is an AI-powered code review tool built during a 10-day hackathon with the Borderless Coding mentorship program. It provides instant feedback on bugs, security vulnerabilities, and performance issues through a CLI tool for local reviews and a GitHub App for automatic PR analysis. It features customizable presets, real-time streaming, and project-specific context. I built the web frontend in a five-person team that took second place.',
    gifPreview: {
      desktop: '/projects/bugless/videos/desktop.webm',
      mobile: '/projects/bugless/videos/mobile.webm',
    },
    detailedImages: [
      '/projects/bugless/images/screenshot-1.png',
      '/projects/bugless/images/screenshot-2.png',
      '/projects/bugless/images/screenshot-3.png',
      '/projects/bugless/images/screenshot-4.png',
    ],
    stack: [
      'Next.js',
      'Framer Motion',
      'Node.js',
      'Express',
      'TypeScript',
      'Gemini API',
      'Postgres',
    ],
    detailsHref: '/work/bugless' as Route,
    links: [
      {
        label: 'Live',
        href: 'https://bugless-psi.vercel.app/',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ProgramadoresSemPatria/HB03-2025_bugless',
        type: 'github',
      },
    ],
  },
]

export const techStack = [
  'TypeScript',
  'React',
  'Next.js',
  'Claude API',
  'OpenAI API',
  'Gemini API',
  'Claude Code',
  'MCP',
  'n8n',
  'TanStack Start',
  'TanStack Query',
  'TanStack Router',
  'Tailwind CSS',
  'shadcn/ui',
  'Radix UI',
  'Zustand',
  'Node.js',
  'Bun',
  'Hono',
  'PostgreSQL',
  'Drizzle',
  'Prisma',
  'Supabase',
  'Express',
  'MySQL',
  'Motion',
  'Python',
  'Vitest',
  'Playwright',
]

export type Social = {
  name: string
  href: string
  username: string
  icon: React.ReactNode
}

export const socials = [
  {
    name: 'Email',
    href: 'mailto:levyprado28@gmail.com',
    username: 'levyprado28@gmail.com',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        width='36'
        height='36'
        color='inherit'
        fill='none'
        className='transition-[color] duration-350'
      >
        <path
          d='M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinejoin='round'
        />
        <path
          d='M2.01577 13.4756C2.08114 16.5412 2.11383 18.0739 3.24496 19.2094C4.37608 20.3448 5.95033 20.3843 9.09883 20.4634C11.0393 20.5122 12.9607 20.5122 14.9012 20.4634C18.0497 20.3843 19.6239 20.3448 20.7551 19.2094C21.8862 18.0739 21.9189 16.5412 21.9842 13.4756C22.0053 12.4899 22.0053 11.5101 21.9842 10.5244C21.9189 7.45886 21.8862 5.92609 20.7551 4.79066C19.6239 3.65523 18.0497 3.61568 14.9012 3.53657C12.9607 3.48781 11.0393 3.48781 9.09882 3.53656C5.95033 3.61566 4.37608 3.65521 3.24495 4.79065C2.11382 5.92608 2.08114 7.45885 2.01576 10.5244C1.99474 11.5101 1.99475 12.4899 2.01577 13.4756Z'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinejoin='round'
        />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/levy-prado/',
    username: '@levy-prado',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        width='36'
        height='36'
        color='inherit'
        fill='none'
        className='transition-[color] duration-350'
      >
        <path
          d='M7 10V17'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M11 13V17M11 13C11 11.3431 12.3431 10 14 10C15.6569 10 17 11.3431 17 13V17M11 13V10'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M7.00801 7L6.99902 7'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinejoin='round'
        />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/levyprado',
    username: '@levyprado',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        width='36'
        height='36'
        color='inherit'
        fill='none'
        className='transition-[color] duration-350'
      >
        <path
          d='M6.51734 17.1132C6.91177 17.6905 8.10883 18.9228 9.74168 19.2333M9.86428 22C8.83582 21.8306 2 19.6057 2 12.0926C2 5.06329 8.0019 2 12.0008 2C15.9996 2 22 5.06329 22 12.0926C22 19.6057 15.1642 21.8306 14.1357 22C14.1357 22 13.9267 18.5826 14.0487 17.9969C14.1706 17.4113 13.7552 16.4688 13.7552 16.4688C14.7262 16.1055 16.2043 15.5847 16.7001 14.1874C17.0848 13.1032 17.3268 11.5288 16.2508 10.0489C16.2508 10.0489 16.5318 7.65809 15.9996 7.56548C15.4675 7.47287 13.8998 8.51192 13.8998 8.51192C13.4432 8.38248 12.4243 8.13476 12.0018 8.17939C11.5792 8.13476 10.5568 8.38248 10.1002 8.51192C10.1002 8.51192 8.53249 7.47287 8.00036 7.56548C7.46823 7.65809 7.74917 10.0489 7.74917 10.0489C6.67316 11.5288 6.91516 13.1032 7.2999 14.1874C7.79575 15.5847 9.27384 16.1055 10.2448 16.4688C10.2448 16.4688 9.82944 17.4113 9.95135 17.9969C10.0733 18.5826 9.86428 22 9.86428 22Z'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
  },
]
