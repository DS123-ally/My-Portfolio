'use client'

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search } from 'lucide-react'
import { site } from '@/lib/site'
import { CommandPalette } from '@/components/site/CommandPalette'
import { PullCord } from '@/components/site/PullCord'

const NAV = [
  { label: 'home', href: '/' },
  { label: 'about', href: '/#about' },
  { label: 'projects', href: '/#projects' },
  { label: 'blog', href: '/blog' },
  { label: 'tech stack', href: '/#skills' },
  { label: 'experience', href: '/#experience' },
  { label: 'contact', href: '/#contact' },
]

type SiteShellContextValue = {
  openPalette: () => void
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

const SiteShellContext = createContext<SiteShellContextValue | null>(null)

export function useSiteShell() {
  const ctx = useContext(SiteShellContext)
  if (!ctx) throw new Error('useSiteShell must be used inside SiteShell')
  return ctx
}

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener('theme-change', callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener('theme-change', callback)
  }
}

function getThemeSnapshot(): 'dark' | 'light' {
  return window.localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
}

function getThemeServerSnapshot(): 'dark' | 'light' {
  return 'dark'
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot)
  const [clock, setClock] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: site.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date())
    const initial = window.setTimeout(() => setClock(format()), 0)
    const id = window.setInterval(() => setClock(format()), 1000)
    return () => {
      window.clearTimeout(initial)
      window.clearInterval(id)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dot = document.getElementById('cursor-dot')
    const ring = document.getElementById('cursor-ring')
    if (!dot || !ring) return

    let x = -40
    let y = -40
    let rx = -40
    let ry = -40
    let frame = 0
    const paint = () => {
      dot.style.transform = `translate(${x - 2.5}px, ${y - 2.5}px)`
      ring.style.transform = `translate(${rx - 13}px, ${ry - 13}px)`
    }
    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      paint()
      frame = requestAnimationFrame(loop)
    }
    const move = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
      dot.style.opacity = '1'
      ring.style.opacity = '0.28'
      const target = event.target
      const hot = target instanceof Element && !!target.closest('a, button, input')
      ring.style.width = hot ? '36px' : '26px'
      ring.style.height = hot ? '36px' : '26px'
    }
    document.documentElement.classList.add('cursor-on')
    document.addEventListener('mousemove', move)
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('mousemove', move)
      document.documentElement.classList.remove('cursor-on')
    }
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem('theme', next)
    window.dispatchEvent(new Event('theme-change'))
  }

  return (
    <SiteShellContext.Provider value={{ openPalette: () => setPaletteOpen(true), theme, toggleTheme }}>
      <div className="atmosphere pb-16 font-sans text-[var(--fg)]">
        <div id="cursor-dot" aria-hidden="true" />
        <div id="cursor-ring" aria-hidden="true" />
        <PullCord onToggle={toggleTheme} />

        <header className="relative z-20">
          <div className="shell flex items-center justify-end gap-4 px-6 py-5 sm:px-8">
            <nav aria-label="Primary" className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-[13px] text-[var(--muted)]">
              {NAV.map((link) => {
                const isCurrent =
                  (link.href === '/' && pathname === '/') ||
                  (link.href === '/blog' && pathname?.startsWith('/blog'))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`nav-link py-1 lowercase hover:text-[var(--fg)] ${isCurrent ? 'text-[var(--fg)]' : ''}`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open search"
              className="grid size-7 place-items-center text-[var(--muted)] hover:text-[var(--fg)]"
            >
              <Search className="size-3.5" />
            </button>
          </div>
        </header>

        {children}

        <footer className="relative z-10 mt-14 border-t border-[var(--line)]">
          <div className="shell flex items-center justify-between gap-4 px-6 py-4 sm:px-8">
            <p className="font-mono text-[11px] tracking-wide text-[var(--muted)]">
              © {new Date().getFullYear()} {site.name}
            </p>
            <button type="button" onClick={toggleTheme} className="font-mono text-[11px] text-[var(--soft)] hover:text-[var(--fg)]">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <time className="font-mono text-[11px] tabular-nums text-[var(--muted)]">{clock || 'IST'}</time>
          </div>
        </footer>

        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
        />
      </div>
    </SiteShellContext.Provider>
  )
}
