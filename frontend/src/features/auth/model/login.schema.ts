import { z } from 'zod'

export const loginBodySchema = z.object({
  username: z.string().trim().min(1, { error: 'Username is required' }),

  password: z
    .string()
    .min(1, { error: 'Password is required' })
    .max(128, { error: 'Password must be at most 128 characters' }),
})

export type LoginFormValues = z.infer<typeof loginBodySchema>
