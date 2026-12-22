'use client'

import { Moon, Sun } from 'lucide-react'

/**
 * Two-state theme toggle. The initial theme is applied before paint by the
 * inline script in the root layout; icons swap via CSS, so server and client
 * markup are identical (no hydration mismatch, no flash).
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const current =
      root.dataset.theme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-10 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
    >
      <Sun className="icon-sun size-[1.125rem]" aria-hidden="true" />
      <Moon className="icon-moon size-[1.125rem]" aria-hidden="true" />
    </button>
  )
}

/** Runs in <head> before first paint. Kept tiny and dependency-free. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})();`
