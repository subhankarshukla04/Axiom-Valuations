'use client'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  function flip() {
    const root = document.documentElement
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    root.setAttribute('data-theme', next)
    try { localStorage.setItem('axiom-theme', next) } catch {}
  }
  return (
    <button
      type="button"
      onClick={flip}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <Sun aria-hidden size={15} className="[[data-theme=light]_&]:hidden" />
      <Moon aria-hidden size={15} className="hidden [[data-theme=light]_&]:block" />
    </button>
  )
}
