'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export type ArchivePost = {
  id: string
  href: string
  title: string | null
  thumbnail: string | null
  /** Empty when the post has no date */
  year: string
  date: string
  category: string | null
  readTime: number | null
}

/** Every post, one tile per year. Expects the posts newest first, with undated ones last. */
export default function BlogArchive({ posts }: { posts: ArchivePost[] }) {
  const [category, setCategory] = useState<string | null>(null)

  const categories = [...new Set(posts.flatMap((post) => post.category ?? []))].sort((a, b) => a.localeCompare(b))
  const shown = category ? posts.filter((post) => post.category === category) : posts
  const hasThumbnails = posts.some((post) => post.thumbnail)
  const years = [...new Set(shown.map((post) => post.year))]

  return (
    <div className="board">
      <header className="tile tile-ink">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h1 className="tile-title">All posts</h1>
          {posts.length > 0 && (
            <p role="status" className="meta">
              {shown.length} {shown.length === 1 ? 'post' : 'posts'}
            </p>
          )}
        </div>
        {posts.length === 0 && <p className="mt-6 text-on-ink-soft">New posts coming soon!</p>}
        {categories.length > 1 && (
          <div role="group" aria-label="Filter by category" className="mt-6 flex flex-wrap gap-2.5">
            {[null, ...categories].map((option) => (
              <button
                key={option ?? ''}
                type="button"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
                className="min-h-11 border border-ink-line px-4 py-2 text-left text-[15px] font-medium leading-tight transition-colors duration-150 hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
              >
                {option ?? 'All'}
              </button>
            ))}
          </div>
        )}
      </header>

      {years.map((year) => (
        <section
          key={year}
          aria-labelledby={`year-${year || 'undated'}`}
          className="tile lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,10fr)] lg:gap-x-6"
        >
          <h2 id={`year-${year || 'undated'}`} className="tile-title">
            {year || 'Undated'}
          </h2>
          <ol className="mt-4 lg:-mt-2">
            {shown
              .filter((post) => post.year === year)
              .map((post) => (
                <li key={post.id} className="border-t border-line lg:first:border-t-0">
                  <Link
                    href={post.href}
                    className="group flex gap-4 py-3.5 lg:items-center lg:gap-6"
                  >
                    {/* Decorative, since the title is right beside it. A plain block stands in for a missing image. */}
                    {hasThumbnails && (
                      <span className="aspect-video w-20 shrink-0 self-start bg-line lg:w-24">
                        {post.thumbnail && (
                          <Image
                            src={post.thumbnail}
                            alt=""
                            width={96}
                            height={54}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </span>
                    )}
                    <span className="grid min-w-0 flex-1 gap-x-6 gap-y-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-baseline">
                      <strong className="text-lg font-semibold leading-snug tracking-[-0.015em] underline-offset-4 [overflow-wrap:anywhere] group-hover:underline group-hover:decoration-brand group-hover:decoration-[3px]">
                        {post.title}
                      </strong>
                      {/* Fixed columns on wide screens, so a missing detail leaves a gap and the rest still line up */}
                      <span className="meta flex flex-wrap gap-x-4 gap-y-0.5 lg:grid lg:grid-cols-[72px_minmax(0,1fr)_88px]">
                        {post.date && <span className="lg:col-start-1 lg:row-start-1">{post.date}</span>}
                        {post.category && <span className="lg:col-start-2 lg:row-start-1">{post.category}</span>}
                        {post.readTime && (
                          <span className="lg:col-start-3 lg:row-start-1 lg:text-right">{post.readTime} min read</span>
                        )}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
