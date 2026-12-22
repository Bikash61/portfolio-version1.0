'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '@/content/site'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme-toggle'
import { buttonClasses } from './ui'

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  // Close the menu when the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5 rounded-md">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-fg font-mono text-[0.7rem] font-semibold tracking-tight text-bg transition-transform duration-200 group-hover:-rotate-6"
          >
            {site.initials}
          </span>
          <span className="text-sm font-medium tracking-tight text-fg">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3 py-2 text-sm text-fg-muted transition-colors hover:text-fg',
                    isActive(pathname, item.href) && 'text-fg',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/resume" className={buttonClasses('secondary', 'hidden h-9 px-4 sm:inline-flex')}>
            Resume
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-fg-muted hover:bg-surface-hover hover:text-fg lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-border bg-bg lg:hidden">
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="grid gap-1">
            {[...nav, { label: 'Resume', href: '/resume' }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className="block rounded-lg px-3 py-3 text-base text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
