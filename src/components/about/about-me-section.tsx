import Section from '@/components/ui/section'

export default function AboutMeSection() {
  return (
    <Section className='gap-6'>
      <h3 className='text-2xl font-medium md:text-3xl'>
        I treat every project like it&apos;s my own startup
      </h3>
      <p className='font-serif text-lg leading-relaxed text-accent'>
        I started coding seriously in January 2024. Less than two years later
        I&apos;ve already shipped production-grade social media platforms,
        e-commerce systems with admin panels, and AI-powered developer tools —
        all solo.
      </p>
      <p className='font-serif text-lg leading-relaxed text-accent'>
        No college degree. No bootcamp. Just pure obsession, early mornings, and
        the belief that if I don&apos;t know how to do something yet… I&apos;ll
        figure it out before sunrise.
      </p>
    </Section>
  )
}
