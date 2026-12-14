'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { login } from '../api/login'
import { loginBodySchema, type LoginFormValues } from '../model/login.schema'

const inputClassName =
  'h-[2.625rem] w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive'

export const LoginForm = ({
  isFirstTime = false,
}: {
  isFirstTime?: boolean
}) => {
  const [statusMessage, setStatusMessage] = useState('')
  const resolver = zodResolver(loginBodySchema)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver,
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const onSubmit = async (values: LoginFormValues) => {
    setStatusMessage('')

    try {
      const { data } = await login(values.username, values.password)
      setStatusMessage(
        data.kind === 'activationRequired'
          ? 'Temporary credentials accepted. Next step: verify your work email.'
          : 'You’re signed in.',
      )
    } catch {
      setError('root', {
        message: 'Unable to sign in. Please try again.',
      })
    }
  }

  return (
    <form
      className='space-y-4'
      noValidate
      onSubmit={handleSubmit(onSubmit, () => setStatusMessage(''))}
    >
      <div className='space-y-2'>
        <label
          htmlFor='username'
          className='block text-[0.8125rem] font-medium'
        >
          Username
        </label>
        <input
          id='username'
          type='text'
          autoComplete='username'
          className={inputClassName}
          aria-invalid={!!errors.username}
          aria-describedby={errors.username ? 'username-error' : undefined}
          {...register('username')}
        />
        {errors.username && (
          <p
            id='username-error'
            role='alert'
            className='text-sm text-destructive'
          >
            {errors.username.message}
          </p>
        )}
      </div>

      <div className='space-y-2'>
        <label
          htmlFor='password'
          className='block text-[0.8125rem] font-medium'
        >
          {isFirstTime ? 'Temporary password' : 'Password'}
        </label>
        <input
          id='password'
          type='password'
          autoComplete='current-password'
          className={inputClassName}
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'password-error' : undefined}
          {...register('password')}
        />
        {errors.password && (
          <p
            id='password-error'
            role='alert'
            className='text-sm text-destructive'
          >
            {errors.password.message}
          </p>
        )}
      </div>

      {errors.root?.message && (
        <p role='alert' className='text-sm text-destructive'>
          {errors.root.message}
        </p>
      )}

      <Button
        type='submit'
        disabled={isSubmitting}
        className='mt-3 h-11 w-full gap-2.5'
      >
        {isSubmitting
          ? 'Signing in…'
          : isFirstTime
            ? 'Activate account'
            : 'Sign in'}
        {!isSubmitting && <ArrowRight aria-hidden='true' className='size-4' />}
      </Button>

      {statusMessage && (
        <p role='status' className='text-sm text-muted-foreground'>
          {statusMessage}
        </p>
      )}
    </form>
  )
}
