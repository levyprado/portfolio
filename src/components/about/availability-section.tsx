import AnimatedSection from '@/components/ui/animated-section'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'

export default function AvailabilitySection() {
  return (
    <AnimatedSection>
      <SectionTitle>What I&apos;m looking for</SectionTitle>
      <SectionDescription>
        My first official remote full-time role. I&apos;ve been freelancing and
        building solo for almost two years — now I want to join a team that
        moves fast, ships often, and lets me own big pieces of the product.
      </SectionDescription>
      <SectionDescription>
        I&apos;m open to startups, agencies, product companies — anywhere I can
        keep shipping, keep learning at 10x speed, and keep treating the product
        like it&apos;s mine.
      </SectionDescription>
    </AnimatedSection>
  )
}
