import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="text-lg font-extrabold tracking-tight text-navy">{profile.name}</a>
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map(([label, href]) => (
            <li key={href}><a href={href} className="text-sm font-semibold text-slate-600 hover:text-navy">{label}</a></li>
          ))}
        </ul>
        <button className="rounded-lg p-2 text-navy md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-slate-200 bg-white px-5 py-3 md:hidden">
          {navLinks.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)} className="block py-3 font-semibold text-navy">{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
