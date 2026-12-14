import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { LoginForm } from '@/features/auth/ui/login-form'

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { mode } = await searchParams
  const isFirstTime = mode === 'activation'

  return (
    <>
      {isFirstTime && (
        <Link
          href='/login'
          className='mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground'
        >
          <ChevronLeft aria-hidden='true' className='size-4' />
          Back to sign in
        </Link>
      )}

      <h1 className='text-3xl leading-tight font-semibold tracking-tight'>
        {isFirstTime ? 'Your first take' : 'Welcome back'}
      </h1>
      <p className='mt-3 text-sm leading-6 text-muted-foreground'>
        {isFirstTime
          ? 'Use the username and temporary password from your studio administrator.'
          : 'Sign in to your FilmForge workspace.'}
      </p>

      <div className='mt-7'>
        <LoginForm
          key={isFirstTime ? 'activation' : 'login'}
          isFirstTime={isFirstTime}
        />
      </div>

      {!isFirstTime && (
        <Link
          href='/login?mode=activation'
          className='mt-5 inline-block text-sm text-(--auth-highlight) underline-offset-4 hover:underline'
        >
          First time here?
        </Link>
      )}
    </>
  )
}
