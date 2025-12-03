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
    href: '/contact',
    label: 'Contact',
  },
]

type ProjectLink = {
  label: string
  href: string
  type: 'github' | 'live'
}

type ProjectHighlight = {
  title: string
  description: string
}

type ProjectChallenge = {
  problem: string
  solution: string
}

export type Project = {
  // Basic
  id: string
  title: string
  tagline: string

  // Media
  thumbnail: string
  gifPreview: {
    mobile: string
    desktop: string
  }
  detailedImages: string[]

  // Tech details
  stack: string[]
  category?: string

  // Links
  detailsHref: Route
  links: ProjectLink[]

  // Status
  status: 'live' | 'in-progress' | 'archived'
  year?: string
  duration?: string

  // Detailed
  detailed?: {
    overview: string
    role?: string
    team?: string
    highlights: ProjectHighlight[]
    challenges?: ProjectChallenge[]
    outcomes?: string[]
  }
}

export const projects: Project[] = [
  {
    id: 'z',
    title: 'Z - Social Media',
    tagline: 'A social media application inspired by X.',
    thumbnail: '/images/z-img.webp',
    gifPreview: {
      desktop: '/videos/z-demo-desktop.webm',
      mobile: '/videos/z-demo-mobile.webm',
    },
    detailedImages: [''],
    stack: ['Tanstack Router', 'TypeScript', 'Better Auth', 'Tanstack Query'],
    category: 'Web Application',
    detailsHref: '/',
    links: [
      {
        label: 'Live',
        href: 'https://z-social-media.com',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://z-social-media.com',
        type: 'github',
      },
    ],
    status: 'live',
    year: '2024',
    duration: '3 months',
    detailed: {
      overview: '',
      role: 'Full-Stack Developer & Designer',
      team: 'Solo Project',
      highlights: [
        {
          title: 'Real-time Everything',
          description: '',
        },
      ],
      challenges: [
        {
          problem: '',
          solution: '',
        },
      ],
      outcomes: [''],
    },
  },
  {
    id: 'benta925',
    title: 'Benta 925',
    tagline:
      'An ecommerce and management platform built on demand for a jewelry business.',
    thumbnail: '/images/benta925-img.webp',
    gifPreview: {
      desktop: '/videos/benta925-demo-desktop.webm',
      mobile: '/videos/benta925-demo-mobile.webm',
    },
    detailedImages: [''],
    stack: ['Node.js', 'Express', 'TypeScript', 'React', 'Tanstack Router'],
    category: 'Web Application',
    detailsHref: '/',
    links: [
      {
        label: 'Live',
        href: 'https://z-social-media.com',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://z-social-media.com',
        type: 'github',
      },
    ],
    status: 'live',
    year: '2024',
    duration: '3 months',
    detailed: {
      overview: '',
      role: 'Full-Stack Developer & Designer',
      team: 'Solo Project',
      highlights: [
        {
          title: 'Real-time Everything',
          description: '',
        },
      ],
      challenges: [
        {
          problem: '',
          solution: '',
        },
      ],
      outcomes: [''],
    },
  },
  {
    id: 'bugless',
    title: 'Bugless',
    tagline:
      'An AI Agent that handles code review, refactoring and GitHub PR reviews. Available as CLI and GitHub app.',
    thumbnail: '/images/bugless-img.webp',
    gifPreview: {
      desktop: '/videos/bugless-demo-desktop.webm',
      mobile: '/videos/bugless-demo-mobile.webm',
    },
    detailedImages: [''],
    stack: [
      '1ode.js',
      'Express',
      'Gemini API',
      'TypeScript',
      'Next.js',
      'Motion',
    ],
    category: 'Web Application',
    detailsHref: '/',
    links: [
      {
        label: 'Live',
        href: 'https://z-social-media.com',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://z-social-media.com',
        type: 'github',
      },
    ],
    status: 'live',
    year: '2024',
    duration: '3 months',
    detailed: {
      overview: '',
      role: 'Full-Stack Developer & Designer',
      team: 'Solo Project',
      highlights: [
        {
          title: 'Real-time Everything',
          description: '',
        },
      ],
      challenges: [
        {
          problem: '',
          solution: '',
        },
      ],
      outcomes: [''],
    },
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
  {
    name: 'X',
    href: 'https://x.com/levypradoo',
    username: '@levypradoo',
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
          d='M3 21L10.5484 13.4516M21 3L13.4516 10.5484M13.4516 10.5484L8 3H3L10.5484 13.4516M13.4516 10.5484L21 21H16L10.5484 13.4516'
          stroke='currentColor'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
  },
]
