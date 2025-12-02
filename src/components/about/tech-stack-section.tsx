import AnimatedSection from '@/components/ui/animated-section'
import Badge from '@/components/ui/badge'
import { techStack } from '@/lib/constants'

export default function TechStackSection() {
  return (
    <AnimatedSection>
      <h3 className='text-2xl font-medium md:text-3xl'>Current stack I own</h3>
      <div className='flex flex-wrap gap-3'>
        {techStack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </AnimatedSection>
  )
}
