export default function SectionDescription({
  children,
}: React.ComponentProps<'p'>) {
  return (
    <p className='font-serif text-lg leading-relaxed text-accent'>{children}</p>
  )
}
