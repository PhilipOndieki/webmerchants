'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks } from '@/data/content'

// Set to false in January to remove the Christmas hat.
const SHOW_CHRISTMAS = true

function SantaHat({ className }: { className: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 18 14" aria-hidden="true" className={`absolute -rotate-12 ${className}`}>
      <path d="M2 11 Q4 2 14 2 L16 11 Z" fill="#B3261E" />
      <rect x="1" y="10" width="16" height="3" rx="1.5" fill="#F0EDE8" />
      <circle cx="15" cy="2.5" r="2" fill="#F0EDE8" />
    </svg>
  )
}

export default function Navbar(): React.JSX.Element {
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const pathname = usePathname()

  // Keeps the ProjectJs tab active on every lesson page.
  const isActive = (href: string): boolean =>
    href.startsWith('/learn') ? pathname.startsWith('/learn') : pathname === href

  useEffect((): (() => void) => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return (): void => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = (): void => setMenuOpen(false)

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 lg:px-12 h-[72px] transition-all duration-300 ${
          scrolled
            ? 'bg-wm-black border-b border-wm-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 group">
          <span className="font-display text-[22px] text-wm-off tracking-tight">W</span>
          <svg
            width="6"
            height="6"
            viewBox="0 0 6 6"
            fill="none"
            className="flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <circle cx="3" cy="3" r="3" fill="#C9A84C" />
          </svg>
          <span className="font-display text-[22px] text-wm-off tracking-tight group-hover:text-gold transition-colors">
            Webmerchants
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8 ml-auto">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative font-body text-[15px] tracking-[0.18em] transition-colors duration-200 ${
                  isActive(link.href) ? 'text-gold' : 'text-white hover:text-gold'
                }`}
              >
                {SHOW_CHRISTMAS && link.label === 'ProjectJs' && (
                  <SantaHat className="w-5 h-4 -top-3 -left-3" />
                )}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={(): void => setMenuOpen(true)}
          aria-label="Open menu"
          className="lg:hidden flex flex-col gap-[5px] p-2"
        >
          <span className="block w-6 h-px bg-wm-off" />
          <span className="block w-6 h-px bg-wm-off" />
          <span className="block w-4 h-px bg-gold" />
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-wm-black z-50 flex flex-col items-center justify-center lg:hidden">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="absolute top-6 right-6 text-wm-grey hover:text-gold transition-colors text-3xl leading-none"
          >
            ×
          </button>
          <ul className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`relative font-display text-5xl transition-colors duration-200 tracking-wide ${
                    isActive(link.href) ? 'text-gold' : 'text-wm-off hover:text-gold'
                  }`}
                >
                  {SHOW_CHRISTMAS && link.label === 'ProjectJs' && (
                    <SantaHat className="w-8 h-6 -top-4 -left-5" />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/pricing"
            onClick={closeMenu}
            className="mt-12 font-body text-[11px] uppercase tracking-[0.2em] bg-gold text-wm-black px-8 py-4 hover:bg-gold-light transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </>
  )
}