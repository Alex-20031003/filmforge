import Logo from '@/shared/ui/logo'

export default function AuthBanner() {
  return (
    <aside className='px-6 pt-8 sm:px-10 lg:flex lg:flex-col lg:justify-between lg:gap-12 lg:border-r lg:border-border lg:bg-[radial-gradient(ellipse_at_50%_82%,var(--auth-glow),transparent_70%)] lg:bg-(--auth-panel) lg:px-[clamp(2rem,2.6vw,3rem)] lg:py-12'>
      <div className='w-fit'>
        <Logo />
      </div>

      <div className='hidden lg:block'>
        <p className='text-xs tracking-[0.12em] text-muted-foreground uppercase'>
          The company behind the story
        </p>
        <p className='mt-5 text-[clamp(2.5rem,3.65vw,4.5rem)] leading-[1.16] font-normal tracking-tighter'>
          <span className='block'>Great stories.</span>
          <span className='block'>Extraordinary people.</span>
          <span className='block text-(--auth-highlight)'>One workspace.</span>
        </p>
        <p className='mt-6 max-w-88 text-sm leading-7 text-muted-foreground'>
          Bring the moving parts of your next production together. From the
          first scene to the final take.
        </p>
      </div>

      <p className='hidden text-xs tracking-wide text-muted-foreground uppercase lg:block'>
        FilmForge Studios{' '}
        <span className='px-2' aria-hidden='true'>
          /
        </span>{' '}
        Internal production workspace
      </p>
    </aside>
  )
}
