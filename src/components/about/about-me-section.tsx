import Section from '@/components/ui/section'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'

export default function AboutMeSection() {
  return (
    <>
      <Section className='gap-6'>
        <SectionTitle>I&apos;ve shipped:</SectionTitle>
        <SectionDescription>
          - A real-time social platform (think X/Twitter clone) <br />- A full
          e-commerce + admin dashboard for a jewelry brand <br />- An AI code
          review agent (CLI + GitHub App) where I built the entire frontend
          experience
        </SectionDescription>
        <SectionDescription>
          All built from scratch. Taking ownership from database design to
          deployment. Pure obsession and the drive to figure out whatever I
          don&apos;t know yet.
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
