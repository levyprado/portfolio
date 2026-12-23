import Section from '@/components/ui/section'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'

export default function AboutMeSection() {
  return (
    <>
      <Section className='gap-6'>
        <SectionTitle>I&apos;ve shipped:</SectionTitle>
        <SectionDescription>
          - An HR and staffing platform for a US company, with admin, client,
          and staff portals, replacing a stack of low-code tools <br />- Three
          AI knowledge assistants built from 140+ video lessons, with answers
          that cite their source <br />- n8n automations and AI agents for a US
          real estate group&apos;s leads, contracts, and campaigns <br />- A
          social platform (think X/Twitter clone) <br />- A full e-commerce +
          admin dashboard for a jewelry brand <br />- An AI code review agent
          (CLI + GitHub App) where I built the entire frontend experience <br />
          - A full migration of a client&apos;s website from plain HTML/CSS to
          Next.js, keeping SEO and performance intact <br />- An AI-powered
          Socratic programming tutor that uses Claude with vision to evaluate
          system design diagrams
        </SectionDescription>
        <SectionDescription>
          I take ownership from database design to deployment. Pure obsession
          and the drive to figure out whatever I don&apos;t know yet.
        </SectionDescription>
      </Section>

      <Section className='gap-6'>
        <SectionTitle>How I work now</SectionTitle>
        <SectionDescription>
          I direct AI coding agents instead of just prompting them. Every
          feature starts as a written spec, gets split into small tickets, and
          goes through Claude Code with code review and automated tests before
          it ships. The agents write a lot of the code. The architecture, the
          decisions, and the result are mine.
        </SectionDescription>
        <SectionDescription>
          I also build with AI as the product, not just the tool: integrating
          OpenAI and Gemini into production systems, and testing what they
          answer before anyone relies on it.
        </SectionDescription>
      </Section>

      <Section className='gap-6'>
        <SectionTitle>What makes me different</SectionTitle>
        <SectionDescription>
          I came from frontend, so I don&apos;t just make things work. I make
          them feel right. Clean UX and interfaces that don&apos;t fight the
          user.
        </SectionDescription>
        <SectionDescription>
          I write code like I&apos;m the one who has to maintain it. Early on, I
          learned that messy code becomes my own problem in 3 months, so I
          obsess over structure, clean architecture, and following best
          practices.
        </SectionDescription>
      </Section>
    </>
  )
}
