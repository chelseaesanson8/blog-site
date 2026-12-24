import { cn } from '@/lib/utils'

const paths = {
  out: 'M4 12 12 4M5.5 4H12v6.5',
  next: 'M2.5 8h11M9 3.5 13.5 8 9 12.5',
  back: 'M13.5 8h-11M7 3.5 2.5 8 7 12.5',
}

type Props = {
  direction?: keyof typeof paths
  className?: string
}

export default function Arrow({ direction = 'next', className }: Props) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('h-4 w-4 shrink-0', className)}>
      <path d={paths[direction]} fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
