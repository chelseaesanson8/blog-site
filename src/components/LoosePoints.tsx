'use client'

import { useEffect, useRef } from 'react'
import { gsap, MOTION_OK } from '@/lib/gsap'

const COLORS = ['#f0832a', '#f0832a', '#8b8b8b', '#6d6d6d', '#3f7cc4', '#4aa86e']
const MAX_POINTS = 160

type Point = {
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  w: number
  h: number
  color: string
}

/** Points coming off the rock wall: a short burst on load, then only near the mouse. */
export default function LoosePoints({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest('section')
    const ctx = canvas?.getContext('2d')
    if (!canvas || !hero || !ctx) return

    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      let points: Point[] = []
      let width = 0
      let height = 0
      let running = false
      let burst = 3.5

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2)
        const rect = canvas.getBoundingClientRect()
        width = rect.width
        height = rect.height
        canvas.width = width * ratio
        canvas.height = height * ratio
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      }

      const add = (y: number, speed: number) => {
        if (points.length >= MAX_POINTS) return
        points.push({
          x: width * (0.16 + Math.random() * 0.2),
          y,
          vx: -(18 + Math.random() * 60) * speed,
          vy: (Math.random() - 0.5) * 16,
          age: 0,
          life: 1 + Math.random() * 1.8,
          w: Math.random() < 0.5 ? 2 : 1.5,
          h: Math.random() < 0.4 ? 4 : 2,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }

      const tick = (_time: number, delta: number) => {
        const dt = Math.min(delta, 50) / 1000
        if (burst > 0) {
          burst -= dt
          if (Math.random() < burst * 0.45) add(Math.random() * height, 1)
        }
        ctx.clearRect(0, 0, width, height)
        points.forEach((p) => {
          p.age += dt
        })
        points = points.filter((p) => p.age < p.life)
        for (const p of points) {
          p.x += p.vx * dt
          p.y += p.vy * dt
          const k = p.age / p.life
          ctx.globalAlpha = Math.min(1, k * 6) * (1 - k)
          ctx.fillStyle = p.color
          ctx.fillRect(p.x, p.y, p.w, p.h)
        }
        if (!points.length && burst <= 0) stop()
      }

      const start = () => {
        if (running) return
        resize()
        if (!width) return
        running = true
        gsap.ticker.add(tick)
      }

      const stop = () => {
        running = false
        points = []
        burst = 0
        ctx.clearRect(0, 0, width, height)
        gsap.ticker.remove(tick)
      }

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        start()
        const y = e.clientY - canvas.getBoundingClientRect().top
        for (let i = 0; i < 2; i++) add(y + (Math.random() - 0.5) * 90, 1.5)
      }
      const onResize = () => {
        if (running) resize()
      }

      start()
      hero.addEventListener('pointermove', onPointerMove)
      window.addEventListener('resize', onResize)

      return () => {
        stop()
        hero.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('resize', onResize)
      }
    })

    return () => mm.revert()
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
