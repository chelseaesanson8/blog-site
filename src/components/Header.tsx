import Link from 'next/link'
import CSLogo from './CSLogo'
import ThemeToggle from './ThemeToggle'
import { cn } from '@/lib/utils'

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#blog', label: 'Blog' },
  { href: '/#experience', label: 'Experience', className: 'hidden md:inline-flex' },
  { href: '/#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg backdrop-saturate-150 [background-color:color-mix(in_srgb,var(--ground)_78%,transparent)]">
      <a
        href="#main"
        className="absolute left-4 top-2.5 z-10 -translate-y-20 bg-ink px-4 py-3 text-on-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-board items-center gap-[clamp(8px,2vw,28px)] px-3 py-2.5 md:px-[clamp(12px,2vw,30px)]">
        <Link href="/" aria-label="Developed by Chels, home" className="mr-auto inline-flex min-h-11 items-center text-fg">
          <CSLogo className="h-9 w-auto md:h-10" />
        </Link>
        <nav aria-label="Main" className="flex gap-[clamp(0px,1.2vw,14px)]">
          {links.map(({ href, label, className }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'inline-flex min-h-11 items-center px-2 text-[15px] font-medium underline-offset-[5px] hover:underline hover:decoration-brand hover:decoration-[3px]',
                className,
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
