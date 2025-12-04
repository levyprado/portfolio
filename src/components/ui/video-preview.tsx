interface VideoPreviewProps {
  srcMobile: string
  srcDesktop: string
}

export default function VideoPreview({
  srcMobile,
  srcDesktop,
}: VideoPreviewProps) {
  return (
    <div className='aspect-[9/16.8] w-full overflow-hidden rounded-xl bg-secondary md:aspect-16/10'>
      <video
        src={srcDesktop}
        autoPlay
        loop
        muted
        playsInline
        className='hidden size-full object-cover md:block'
      />
      <video
        src={srcMobile}
        autoPlay
        loop
        muted
        playsInline
        className='size-full object-cover object-top md:hidden'
      />
    </div>
  )
}
