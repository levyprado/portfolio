export default function SectionTitle({ children }: React.ComponentProps<'h2'>) {
  return (
    <h2 className='text-2xl font-medium text-balance md:text-3xl'>
      {children}
    </h2>
  )
}
