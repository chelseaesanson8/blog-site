'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap, MOTION_OK, canPlayIntro } from '@/lib/gsap'
import Arrow from './Arrow'
import LoosePoints from './LoosePoints'

const HEADLINE = ['Building', 'things', 'for', 'the', 'web']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(ref)
    mm.add(MOTION_OK, () => {
      if (!canPlayIntro()) return
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-word]', { yPercent: 115, duration: 0.9, stagger: 0.06, clearProps: 'transform' })
        .from(
          '[data-underline]',
          { scaleX: 0, transformOrigin: '0 50%', duration: 0.7, ease: 'power2.inOut', clearProps: 'transform' },
          '-=.55',
        )
        .from('[data-intro]', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, clearProps: 'all' }, 0.35)
        .from('[data-photo]', { scale: 1.05, transformOrigin: '100% 60%', duration: 1.4, clearProps: 'transform' }, 0)
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="tile overflow-hidden pb-0 [--art:calc(var(--h)*.92)] [--h:clamp(500px,44vw,580px)] md:flex md:min-h-[var(--h)] md:pb-[clamp(20px,2.4vw,32px)]"
    >
      <div className="relative z-10 flex flex-col justify-between gap-6 md:w-[calc(100%-var(--art)*.88)] lg:w-[calc(100%-var(--art)*.8)] md:gap-10">
        <h1 className="-mt-[.06em] text-[clamp(50px,16.4vw,92px)] font-semibold leading-[.98] tracking-[-0.05em] md:text-[clamp(50px,7.1vw,96px)]">
          {HEADLINE.map((word) => (
            <span key={word}>
              {/* Each word rises out of its own clipped box; the negative margins cancel the box's padding */}
              <span className="relative -mb-[.16em] -mr-[.05em] -mt-[.06em] inline-block overflow-hidden pb-[.16em] pr-[.05em] pt-[.06em] align-top">
                <span data-word className="inline-block">
                  {word}
                </span>
                {word === 'web' && (
                  <span
                    data-underline
                    aria-hidden="true"
                    className="absolute bottom-[.07em] left-0 right-[.06em] h-[.085em] bg-brand"
                  />
                )}
              </span>{' '}
            </span>
          ))}
        </h1>
        <div>
          <p data-intro className="max-w-[30em] text-[17px] leading-normal md:text-lg md:leading-normal">
            I&apos;m Chels, a frontend developer based in Northeast Ohio. When I&apos;m not working with code you&apos;ll
            probably find me hanging out watching competitive Call of Duty, outdoors somewhere, or listening to edm
            music.
          </p>
          <div data-intro className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 md:gap-y-2">
            <Link href="/#contact" className="btn group w-full justify-between md:w-auto">
              Let&apos;s work together
              <Arrow className="transition-transform duration-200 ease-settle group-hover:translate-x-[3px]" />
            </Link>
            <a href="https://github.com/chelseaesanson8" className="text-link">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/chelseaesanson" className="text-link">
              LinkedIn
            </a>
            <Link href="/resume" className="text-link">
              Resume
            </Link>
          </div>
        </div>
      </div>
      <div className="relative -mx-[clamp(20px,2.4vw,32px)] mt-5 md:absolute md:inset-y-0 md:right-0 md:mx-0 md:mt-0 md:w-[var(--art)]">
        <Image
          data-photo
          src="/hero.webp"
          alt="Chelsea Sanson, arms out, standing in front of a small cave between mossy rock walls. The left wall breaks up into small points."
          width={1024}
          height={1114}
          priority
          sizes="(max-width: 767px) 100vw, 534px"
          className="aspect-[1024/1040] w-full object-cover object-[60%_40%] md:aspect-auto md:h-full"
        />
        <LoosePoints className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
    </section>
  )
}
