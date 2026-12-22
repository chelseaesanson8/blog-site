'use client'

import { useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, contactTopics, type ContactInput, type ContactTopic } from '@/lib/contactSchema'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import Arrow from './Arrow'

const topics = Object.entries(contactTopics) as [ContactTopic, string][]

const hints: Record<ContactTopic, string> = {
  project: 'Tell me about your project.',
  role: 'Tell me about the role.',
  hi: 'Say hi.',
}

const labelClass = 'mb-1.5 block text-[15px] font-semibold'
const fieldClass =
  'block min-h-12 w-full rounded-none border border-on-brand bg-white px-3.5 py-[11px] text-base leading-snug text-[#141415] placeholder:text-[#66655f] placeholder:opacity-100 aria-[invalid=true]:border-2'
const errorClass = 'mt-1.5 text-sm font-semibold'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const turnstileRef = useRef<TurnstileInstance>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { about: 'project', name: '', email: '', message: '', requestResume: false, website: '' },
  })
  const about = useWatch({ control, name: 'about' })

  const onSubmit = async (data: ContactInput) => {
    if (!turnstileToken) {
      setStatus('error')
      return
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, turnstileToken }),
      })
      if (!res.ok) throw new Error('Request failed')
      reset()
      setStatus('success')
      turnstileRef.current?.reset()
    } catch {
      setStatus('error')
      turnstileRef.current?.reset()
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 self-center">
        <p className="text-lg font-semibold">
          Thanks, your message landed in my inbox. I&apos;ll be in touch shortly.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-dark">
          Send another
        </button>
      </div>
    )
  }

  const field = (name: 'name' | 'email' | 'message') => ({
    id: name,
    className: fieldClass,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...register(name),
  })

  const error = (name: 'name' | 'email' | 'message') =>
    errors[name] && (
      <p id={`${name}-error`} className={errorClass}>
        {errors[name].message}
      </p>
    )

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid content-start gap-4 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>What&apos;s it about?</legend>
        <div className="grid grid-cols-3 divide-x divide-on-brand border border-on-brand">
          {topics.map(([value, label]) => (
            <label key={value} className="relative cursor-pointer">
              <input
                type="radio"
                value={value}
                className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
                {...register('about')}
              />
              <span className="grid min-h-[46px] place-items-center px-1.5 py-1 text-center text-[15px] font-medium leading-tight peer-checked:bg-on-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-on-brand sm:text-base sm:leading-tight">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input autoComplete="name" placeholder="Your name" {...field('name')} />
        {error('name')}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input type="email" autoComplete="email" placeholder="you@example.com" {...field('email')} />
        {error('email')}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea rows={4} placeholder={hints[about ?? 'project']} {...field('message')} />
        {error('message')}
      </div>

      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 justify-self-start font-medium sm:col-span-2">
        <input
          type="checkbox"
          className="h-[22px] w-[22px] shrink-0 cursor-pointer accent-on-brand"
          {...register('requestResume')}
        />
        Send me a copy of your resume
      </label>

      {status === 'error' && (
        <p role="alert" className="text-[15px] font-semibold sm:col-span-2">
          Something went wrong. Please email me directly at chels@developedbychels.com.
        </p>
      )}

      <div className="sm:col-span-2">
        <Turnstile
          ref={turnstileRef}
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
          onSuccess={setTurnstileToken}
          options={{ size: 'invisible' }}
        />
        <button type="submit" disabled={isSubmitting} className="btn btn-dark group">
          {isSubmitting ? 'Sending…' : 'Send message'}
          {!isSubmitting && (
            <Arrow className="transition-transform duration-200 ease-settle group-hover:translate-x-[3px]" />
          )}
        </button>
      </div>
    </form>
  )
}
