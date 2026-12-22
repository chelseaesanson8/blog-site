'use client'

import { useEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '@/lib/gsap'

/** The grid of tiles. Tiles below the fold settle upward as they arrive; nothing is ever hidden. */
export default function Board({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const board = ref.current
    if (!board) return

    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      Array.from(board.children).forEach((tile) => {
        if (tile.getBoundingClientRect().top <= window.innerHeight) return
        gsap.from(tile, {
          y: 36,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: tile, start: 'top 100%', once: true },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <div ref={ref} className="board">
      {children}
    </div>
  )
}
