import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { CASE_STUDIES_QUERY } from '@/sanity/lib/queries'
import type { CASE_STUDIES_QUERYResult } from '@/sanity/types'
import { HIDDEN_CASE_STUDIES, SHOW_SANSON } from '@/lib/site'
import { cn } from '@/lib/utils'
import Arrow from './Arrow'

const options = { next: { revalidate: 60 } }

const normalize = (title: string | null) => title?.trim().toLowerCase() ?? ''

const hidden = HIDDEN_CASE_STUDIES.map(normalize)

const isSanson = ({ title }: { title: string | null }) => normalize(title) === 'sanson technologies'

type LogoVersion = { src: string; width: number; height: number }

type Logo = { onDark: LogoVersion; onLight: LogoVersion; alt: string }

type TileProps = {
  title: string | null
  description: string | null
  stack?: string[] | null
  year?: string | null
  url?: string | null
  postSlug?: string | null
  logo?: Logo | null
  /** The inverse tile: dark by day, light by night */
  ink: boolean
  first: boolean
}

function TileLogo({ logo: { onDark, onLight, alt }, ink }: { logo: Logo; ink: boolean }) {
  const day = ink ? onDark : onLight
  const night = ink ? onLight : onDark

  if (day.src === night.src) return <Image {...day} alt={alt} unoptimized />

  return (
    <>
      <Image {...day} alt={alt} unoptimized className="dark:hidden" />
      <Image {...night} alt={alt} unoptimized className="hidden dark:block" />
    </>
  )
}

function ProjectTile({ title, description, stack, year, url, postSlug, logo, ink, first }: TileProps) {
  return (
    <article
      id={first ? 'work' : undefined}
      className={cn(
        'tile group flex flex-col has-[h2_a:focus-visible]:outline has-[h2_a:focus-visible]:outline-[3px] has-[h2_a:focus-visible]:outline-offset-[3px] has-[h2_a:focus-visible]:outline-[var(--focus)] md:col-span-6 md:[&:last-of-type:nth-of-type(odd)]:col-span-12 md:min-h-[clamp(270px,25vw,340px)]',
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
      {postSlug && (
        // Sits above the title link, which covers the whole tile
        <Link
          href={`/blog/${postSlug}`}
          className={cn('btn relative z-10 mt-6 self-start', ink && 'focus-visible:outline-on-ink')}
        >
          <span>
            Read the post<span className="sr-only"> about {title}</span>
          </span>
          <Arrow />
        </Link>
      )}
      <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-8">
        <p className="meta flex flex-col gap-0.5">
          {stack && stack.length > 0 && <span>{stack.join(', ')}</span>}
          {year && <span>{year}</span>}
        </p>
        {(logo || url) && (
          <div className={cn('flex items-end gap-5', url && 'ml-auto')}>
            {logo && <TileLogo logo={logo} ink={ink} />}
            {url && (
              <span className="box" aria-hidden="true">
                <Arrow direction="out" />
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

const sansonLogo: Logo = {
  onDark: { src: '/sanson-on-dark.svg', width: 170, height: 33 },
  onLight: { src: '/sanson-on-light.svg', width: 170, height: 33 },
  alt: 'Sanson Technologies logo',
}

type SanityLogo = NonNullable<CASE_STUDIES_QUERYResult[number]['logo']>

/** Fits a logo from Sanity into 170 by 64 pixels. */
function toLogoVersion(image: SanityLogo['onDark']): LogoVersion | null {
  if (!image?.asset || !image.size?.width || !image.size.height) return null

  const scale = Math.min(170 / image.size.width, 64 / image.size.height)
  // SVGs are served as they are; other formats at three times the size, for sharp screens
  const isSvg = image.asset._ref.endsWith('-svg')

  return {
    src: isSvg ? urlFor(image.asset).url() : urlFor(image.asset).width(510).fit('max').url(),
    width: Math.round(image.size.width * scale),
    height: Math.round(image.size.height * scale),
  }
}

function toLogo(logo: SanityLogo | null, title: string | null): Logo | null {
  const onDark = toLogoVersion(logo?.onDark ?? null)
  const onLight = toLogoVersion(logo?.onLight ?? null)
  const either = onDark ?? onLight

  return either && { onDark: onDark ?? either, onLight: onLight ?? either, alt: logo?.alt || `${title} logo` }
}

/** One tile per case study in Sanity. Sanson Technologies comes from the code until Sanity has it. */
export default async function ProjectTiles() {
  const caseStudies = await client.fetch(CASE_STUDIES_QUERY, {}, options)
  const visible = caseStudies.filter(
    (project) => !hidden.includes(normalize(project.title)) && (SHOW_SANSON || !isSanson(project)),
  )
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
          postSlug={project.relatedPostSlug}
          logo={toLogo(project.logo, project.title)}
          ink={isInk(index)}
          first={index === 0}
        />
      ))}
      {SHOW_SANSON && !caseStudies.some(isSanson) && (
        <ProjectTile
          title="Sanson Technologies"
          description="A business I'm building that sets up AI agents inside the tools companies already use, starting with leads and inboxes."
          stack={['AI agents', 'branding']}
          year="Work in progress, 2026"
          logo={sansonLogo}
          ink={isInk(visible.length)}
          first={visible.length === 0}
        />
      )}
    </>
  )
}
