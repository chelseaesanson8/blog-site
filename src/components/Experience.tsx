import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { EXPERIENCES_QUERY } from '@/sanity/lib/queries'
import { year } from '@/lib/dates'
import Arrow from './Arrow'

const options = { next: { revalidate: 60 } }

export default async function Experience() {
  const experiences = await client.fetch(EXPERIENCES_QUERY, {}, options)

  const sorted = [...experiences].sort((a, b) => {
    if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1
    return new Date(b.endDate?.date ?? 0).getTime() - new Date(a.endDate?.date ?? 0).getTime()
  })

  return (
    <section id="experience" aria-labelledby="experience-heading" className="tile tile-ink flex flex-col lg:col-span-5">
      <h2 id="experience-heading" className="tile-title">
        Where I&apos;ve been
      </h2>
      <ol className="mb-7 mt-6 grid gap-[26px] md:grid-cols-2 lg:grid-cols-1">
        {sorted.map((job) => {
          const start = year(job.startDate)
          const end = job.isCurrent ? 'present' : year(job.endDate?.date)
          return (
            <li key={job._id} className="border-t border-ink-line pt-[18px]">
              <p className="meta">{[start, end].filter(Boolean).join(' to ')}</p>
              <h3 className="mt-1 text-[21px] font-semibold leading-tight tracking-[-0.015em]">{job.jobTitle}</h3>
              <p>{job.company}</p>
              <p className="mt-2 text-base leading-normal text-on-ink-soft">{job.description}</p>
              {job.skills && job.skills.length > 0 && <p className="meta mt-2">{job.skills.join(', ')}</p>}
            </li>
          )
        })}
      </ol>
      <Link href="/resume" className="group mt-auto flex min-h-11 items-center justify-between font-semibold">
        Resume
        <span className="box" aria-hidden="true">
          <Arrow direction="out" />
        </span>
      </Link>
    </section>
  )
}
