import AnimatedSection from '@/components/ui/animated-section'

export default function AvailabilitySection() {
  return (
    <AnimatedSection>
      <h2 className='text-2xl font-medium md:text-3xl'>
        What I&apos;m looking for
      </h2>
      <p className='font-serif text-lg leading-relaxed text-accent'>
        My first official remote full-time role. I&apos;ve been freelancing and
        building solo for almost two years — now I want to join a team that
        moves fast, ships often, and lets me own big pieces of the product.
      </p>
      <p className='font-serif text-lg leading-relaxed text-accent'>
        I&apos;m open to startups, agencies, product companies — anywhere I can
        keep shipping, keep learning at 10x speed, and keep treating the product
        like it&apos;s mine.
      </p>
    </AnimatedSection>
  )
}
