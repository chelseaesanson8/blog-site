import Link from 'next/link'

const linkClass =
  'inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-brand hover:decoration-[3px]'

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-board flex-wrap justify-between gap-x-6 gap-y-1.5 px-3 pb-7 pt-4 text-[15px] text-fg-soft md:px-[clamp(12px,2vw,30px)]">
      <span className="inline-flex min-h-11 items-center">
        © Chelsea Sanson {new Date().getFullYear()}
      </span>
      <span className="flex flex-wrap gap-x-6">
        <Link href="/blog" className={linkClass}>
          All posts
        </Link>
        <a href="https://buymeacoffee.com/chelseaesanson" className={linkClass}>
          Buy me a coffee
        </a>
        <a href="https://github.com/chelseaesanson8/blog-site" className={linkClass}>
          Site source
        </a>
      </span>
    </footer>
  )
}
