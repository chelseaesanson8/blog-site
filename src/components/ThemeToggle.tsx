'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  // The theme is only known in the browser, so the state is announced after mounting.
  // The switch itself is drawn with dark: styles and is right from the first paint.
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="grid h-11 w-11 place-items-center"
    >
      <span className="relative block h-[22px] w-10 border border-fg">
        <span className="absolute left-[3px] top-[3px] h-3.5 w-3.5 bg-fg transition-transform duration-200 ease-settle dark:translate-x-[18px] dark:bg-brand" />
      </span>
    </button>
  )
}
