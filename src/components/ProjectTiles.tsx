import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { CASE_STUDIES_QUERY } from '@/sanity/lib/queries'
import { HIDDEN_CASE_STUDIES, SHOW_SANSON } from '@/lib/site'
import { cn } from '@/lib/utils'
import Arrow from './Arrow'

const options = { next: { revalidate: 60 } }

const hidden = HIDDEN_CASE_STUDIES.map((title) => title.toLowerCase())

type TileProps = {
  title: string | null
  description: string | null
  stack?: string[] | null
  year?: string | null
  url?: string | null
  logo?: React.ReactNode
  /** The inverse tile: dark by day, light by night */
  ink: boolean
  first: boolean
}

function ProjectTile({ title, description, stack, year, url, logo, ink, first }: TileProps) {
  return (
    <article
      id={first ? 'work' : undefined}
      className={cn(
        'tile group flex flex-col has-[a:focus-visible]:outline has-[a:focus-visible]:outline-[3px] has-[a:focus-visible]:outline-offset-[3px] has-[a:focus-visible]:outline-[var(--focus)] md:col-span-6 md:[&:last-of-type:nth-of-type(odd)]:col-span-12 md:min-h-[clamp(270px,25vw,340px)]',
        ink && 'tile-ink',
      )}
    >
      {/* The section's old address, so links to /#case-studies still land here */}
      {first && <span id="case-studies" className="absolute top-0" />}
      <h2 className="text-balance text-[clamp(34px,4.3vw,60px)] font-semibold leading-none tracking-[-0.045em]">
        {url ? (
          <a href={url} className="after:absolute after:inset-0 focus-visible:outline-none">
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      <p className={cn('mt-4 max-w-[27em] text-lg leading-normal', ink ? 'text-on-ink-soft' : 'text-fg-soft')}>
        {description}
      </p>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-8">
        <p className="meta flex flex-col gap-0.5">
          {stack && stack.length > 0 && <span>{stack.join(', ')}</span>}
          {year && <span>{year}</span>}
        </p>
        {logo}
        {url && (
          <span className="box" aria-hidden="true">
            <Arrow direction="out" />
          </span>
        )}
      </div>
    </article>
  )
}

const sansonLogo = (ink: boolean) => (
  <span className="block w-[170px]">
    <Image
      src={ink ? '/sanson-on-dark.svg' : '/sanson-on-light.svg'}
      alt="Sanson Technologies logo"
      width={170}
      height={33}
      unoptimized
      className="h-auto w-full dark:hidden"
    />
    <Image
      src={ink ? '/sanson-on-light.svg' : '/sanson-on-dark.svg'}
      alt="Sanson Technologies logo"
      width={170}
      height={33}
      unoptimized
      className="hidden h-auto w-full dark:block"
    />
  </span>
)

/** One tile per case study in Sanity, then Sanson Technologies when it's switched on. */
export default async function ProjectTiles() {
  const caseStudies = await client.fetch(CASE_STUDIES_QUERY, {}, options)
  const visible = caseStudies.filter(({ title }) => !hidden.includes(title?.trim().toLowerCase() ?? ''))
  // Dark and light tiles alternate like a checkerboard, two to a row
  const isInk = (index: number) => index % 4 === 0 || index % 4 === 3

  return (
    <>
      {visible.map((project, index) => (
        <ProjectTile
          key={project._id}
          title={project.title}
          description={project.description}
          stack={project.stack}
          year={project.year}
          url={project.liveUrl ?? project.sourceUrl}
          ink={isInk(index)}
          first={index === 0}
        />
      ))}
      {SHOW_SANSON && (
        <ProjectTile
          title="Sanson Technologies"
          description="A business I'm building that sets up AI agents inside the tools companies already use, starting with leads and inboxes."
          stack={['AI agents', 'branding']}
          year="Work in progress, 2026"
          logo={sansonLogo(isInk(visible.length))}
          ink={isInk(visible.length)}
          first={visible.length === 0}
        />
      )}
    </>
  )
}
