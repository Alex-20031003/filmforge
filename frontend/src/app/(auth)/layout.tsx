import AuthBanner from './ui/auth-banner'

type Props = {
  children: React.ReactNode
}

export default function AuthLayout({ children }: Props) {
  return (
    <div className='auth-shell flex min-h-dvh flex-col bg-background text-foreground lg:grid lg:grid-cols-2'>
      <AuthBanner />

      <main className='flex flex-1 items-center justify-center px-6 py-12 sm:px-10 lg:py-16'>
        <div className='w-full max-w-[22.5rem]'>{children}</div>
      </main>
    </div>
  )
}
