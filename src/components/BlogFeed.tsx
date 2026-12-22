import Link from 'next/link'
import type { POSTS_QUERYResult } from '@/sanity/types'
import { monthYear } from '@/lib/dates'
import { cn } from '@/lib/utils'
import Arrow from './Arrow'

type Props = {
  posts: POSTS_QUERYResult
  /** Show only this many, with a link to the rest */
  limit?: number
  as?: 'h1' | 'h2'
  className?: string
}

export default function BlogFeed({ posts, limit = posts.length, as: Heading = 'h2', className }: Props) {
  const shown = posts.slice(0, limit)

  return (
    <section id="blog" aria-labelledby="blog-heading" className={cn('tile flex flex-col', className)}>
      <Heading id="blog-heading" className="tile-title">
        Thoughts &amp; notes
      </Heading>
      {shown.length === 0 ? (
        <p className="mt-6 text-fg-soft">New posts coming soon!</p>
      ) : (
        <ol className="mt-6 grid flex-1 content-start md:auto-rows-fr md:content-stretch">
          {shown.map((post) => (
            <li key={post._id} className="border-t border-line">
              <Link
                href={`/blog/${post.slug?.current}`}
                className="group grid h-full grid-cols-[minmax(0,1fr)_36px] gap-x-4 gap-y-2.5 py-6 md:grid-cols-[128px_minmax(0,1fr)_36px] md:gap-[clamp(16px,2vw,28px)]"
              >
                <span className="meta col-span-full flex flex-wrap gap-x-4 gap-y-0.5 md:col-span-1 md:flex-col md:pt-[.45em]">
                  <span>{monthYear(post.publishedAt)}</span>
                  {post.category?.title && <span>{post.category.title}</span>}
                  {post.readTime && <span>{post.readTime} min read</span>}
                </span>
                <span className="flex flex-col gap-2.5">
                  <strong className="text-balance text-[clamp(23px,2.45vw,34px)] font-semibold leading-[1.08] tracking-[-0.032em]">
                    {post.title}
                  </strong>
                  {post.excerpt && (
                    <span className="max-w-[34em] text-[17px] leading-normal text-fg-soft">{post.excerpt}</span>
                  )}
                </span>
                <span className="box" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
      {shown.length < posts.length && (
        <Link
          href="/blog"
          className="group flex min-h-11 items-center justify-between border-t border-line pt-6 font-semibold"
        >
          All {posts.length} posts
          <span className="box" aria-hidden="true">
            <Arrow />
          </span>
        </Link>
      )}
    </section>
  )
}
