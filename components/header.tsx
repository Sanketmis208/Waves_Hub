'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { RotateCcw, Sun, Moon } from 'lucide-react'

interface HeaderProps {
  onRefresh: () => void
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Topics', href: '/topics' },
]

export function Header({ onRefresh }: HeaderProps) {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = resolvedTheme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 font-semibold text-primary-foreground shadow-lg shadow-primary/40">
            W
          </div>
          <div>
            <p className="text-lg font-bold">WaveHub</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Wireless curation</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-foreground ${pathname === link.href ? 'text-primary' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="rounded-full border border-border/70 p-2 text-muted-foreground hover:text-foreground"
            title="Refresh videos"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="rounded-full border border-border/70 p-2 text-muted-foreground hover:text-foreground"
            title="Toggle theme"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
