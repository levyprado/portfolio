import AnimatedSection from '@/components/ui/animated-section'
import Badge from '@/components/ui/badge'
import { techStack } from '@/lib/constants'
import SectionTitle from '../ui/section-title'

export default function TechStackSection() {
  return (
    <AnimatedSection>
      <SectionTitle>Current stack I own</SectionTitle>
      <div className='flex flex-wrap gap-3'>
        {techStack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </AnimatedSection>
  )
}
