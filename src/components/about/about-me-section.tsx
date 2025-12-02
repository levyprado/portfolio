import Section from '@/components/ui/section'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'

export default function AboutMeSection() {
  return (
    <Section className='gap-6'>
      <SectionTitle>
        I treat every project like it&apos;s my own startup
      </SectionTitle>
      <SectionDescription>
        I started coding seriously in January 2024. Less than two years later
        I&apos;ve already shipped production-grade social media platforms,
        e-commerce systems with admin panels, and AI-powered developer tools —
        all solo.
      </SectionDescription>
      <SectionDescription>
        No college degree. No bootcamp. Just pure obsession, early mornings, and
        the belief that if I don&apos;t know how to do something yet… I&apos;ll
        figure it out before sunrise.
      </SectionDescription>
    </Section>
  )
}
