'use client'

import { useEffect, useRef } from 'react'
import { gsap, MOTION_OK, canPlayIntro } from '@/lib/gsap'
import { LOGO } from '@/lib/site'

// One path per letter. In the original, each letter carries its own shadow line.
const logos = {
  link: {
    viewBox: '0 0 51.5 40',
    c: 'M26.263 1.006A20 20 0 1 0 21.1 39.97V31.548A11.6 11.6 0 1 1 21.553 8.504A14.5 14.5 0 0 1 26.263 1.006Z',
    s: 'M51.5 0H35.6A12.1 12.1 0 0 0 35.6 24.2H39.4A3.7 3.7 0 0 1 39.4 31.6H23.5V40H39.4A12.1 12.1 0 0 0 39.4 15.8H35.6A3.7 3.7 0 0 1 35.6 8.4H51.5Z',
    sColor: 'currentColor',
  },
  original: {
    viewBox: '0 0 85 55',
    c: 'M5 0h30v10h-30zM5 40h30v10h-30zM0 10h10v30h-10zM37.5 5h2.5v7.5h-2.5zM37.5 45h2.5v7.5h-2.5zM12.5 12.5h27.5v2.5h-27.5zM12.5 15h2.5v25h-2.5zM10 52.5h30v2.5h-30z',
    s: 'M45 0h35v10h-35zM45 20h35v10h-35zM45 40h35v10h-35zM45 10h10v10h-10zM70 30h10v10h-10zM82.5 5h2.5v7.5h-2.5zM82.5 25h2.5v27.5h-2.5zM57.5 12.5h27.5v2.5h-27.5zM57.5 15h2.5v5h-2.5zM50 32.5h20v2.5h-20zM50 52.5h35v2.5h-35z',
    sColor: '#f0832a',
  },
}

/** The C and the S slide together on load, then part and close again on hover. */
export default function CSLogo({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    const target = svg?.closest('a')
    if (!svg || !target) return

    const letters = Array.from(svg.children)
    const side = (i: number) => (i === 0 ? -1 : 1)
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      if (canPlayIntro()) {
        gsap.fromTo(
          letters,
          { x: (i) => side(i) * 12, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'expo.out', clearProps: 'opacity' },
        )
      }

      const part = () => {
        if (letters.some((letter) => gsap.isTweening(letter))) return
        gsap
          .timeline()
          .to(letters, { x: (i) => side(i) * 3, duration: 0.16, ease: 'power2.out' })
          .to(letters, { x: 0, duration: 0.5, ease: 'back.out(1.8)' })
      }
      target.addEventListener('pointerenter', part)
      target.addEventListener('focus', part)
      return () => {
        target.removeEventListener('pointerenter', part)
        target.removeEventListener('focus', part)
      }
    })

    return () => mm.revert()
  }, [])

  const logo = logos[LOGO]

  return (
    <svg ref={ref} viewBox={logo.viewBox} aria-hidden="true" overflow="visible" className={className}>
      <path fill="#f0832a" d={logo.c} />
      <path fill={logo.sColor} d={logo.s} />
    </svg>
  )
}
