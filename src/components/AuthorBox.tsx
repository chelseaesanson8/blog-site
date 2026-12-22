import Link from 'next/link'
import { PortableText } from 'next-sanity'
import type { POST_QUERYResult } from '@/sanity/types'

type Props = {
  author: NonNullable<POST_QUERYResult>['author']
  className?: string
}

export default function AuthorBox({ author, className }: Props) {
  if (!author) return null

  return (
    <aside aria-label="About the author" className={className}>
      <p className="meta">Written by {author.name}</p>
      {author.bio && (
        <div className="mt-2 grid gap-2 text-base leading-normal text-fg-soft">
          <PortableText value={author.bio} />
        </div>
      )}
      <Link href="/#contact" className="text-link mt-1.5">
        Let&apos;s work together
      </Link>
    </aside>
  )
}
