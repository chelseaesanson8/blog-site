import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

/** Pass to gsap.matchMedia() so nothing moves when reduced motion is on. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/**
 * The intro only plays when the script arrives promptly at the top of the page,
 * so it never hides text that someone is already reading.
 */
export const canPlayIntro = () => performance.now() < 2500 && window.scrollY < 80

export { gsap, ScrollTrigger }
