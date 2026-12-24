import { z } from 'zod'

export const contactTopics = {
  role: 'A role',
  question: 'A question',
  hi: 'Just saying hi',
} as const

export type ContactTopic = keyof typeof contactTopics

export const contactSchema = z.object({
  about: z.enum(['role', 'question', 'hi']).optional(),
  name: z.string().trim().min(1, 'Add your name.').max(100, 'Keep your name under 100 characters.'),
  email: z.email('Add an email I can reply to.'),
  message: z
    .string()
    .trim()
    .min(10, 'Write at least 10 characters.')
    .max(2000, 'Keep your message under 2,000 characters.'),
  requestResume: z.boolean(),
  website: z.string().optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
