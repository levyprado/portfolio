import { navLinks } from '@/lib/constants'
import NavigationItem from '../ui/navigation-item'
import Container from './container'

export default function Footer() {
  return (
    <Container>
      <footer className='flex items-end justify-between'>
        <span className='font-serif text-accent'>Levy Prado</span>
        <nav>
          <ul className='flex flex-col gap-4 font-serif md:flex-row md:gap-6'>
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavigationItem href={link.href}>{link.label}</NavigationItem>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </Container>
  )
}
