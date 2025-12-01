import { navLinks } from '@/lib/constants'
import NavigationItem from '../ui/navigation-item'

export default function Header() {
  return (
    <header className='flex animate-slide-up items-end justify-between gap-4'>
      <div className='flex flex-col justify-between gap-3.5'>
        <div className='flex flex-col'>
          <span className='text-xl font-medium md:text-2xl'>Levy Prado</span>
          <span className='font-serif md:text-lg'>Full-Stack Developer</span>
        </div>
        <nav>
          <ul className='flex items-center gap-6 font-serif text-accent'>
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavigationItem href={link.href}>{link.label}</NavigationItem>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className='hidden size-22 shrink-0 rounded-full bg-accent xs:block'></div>
    </header>
  )
}
