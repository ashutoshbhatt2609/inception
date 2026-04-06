import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#pillars', label: 'Features' },
    { href: '#feature-suite', label: 'Web Stack' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#community', label: 'Community' },
  ]

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-2rem)] max-w-[1100px] rounded-full px-2 transition-all duration-500 ${
        scrolled
          ? 'bg-[var(--color-bg)]/94 shadow-[0_18px_40px_rgba(0,0,0,0.45)] top-2.5'
          : 'bg-[var(--color-bg)]/75'
      } backdrop-blur-xl border border-white/10`}
    >
      <div className="flex items-center justify-between px-4 py-2.5">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-[var(--color-primary-dark)]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M14 4C14 4 8 10 8 16C8 19.3137 10.6863 22 14 22C17.3137 22 20 19.3137 20 16C20 10 14 4 14 4Z" fill="currentColor" opacity="0.3"/>
            <path d="M14 8C14 8 10 12 10 16C10 18.2091 11.7909 20 14 20C16.2091 20 18 18.2091 18 16C18 12 14 8 14 8Z" fill="currentColor" opacity="0.6"/>
            <circle cx="14" cy="15" r="2.5" fill="currentColor"/>
          </svg>
          <span className="text-[0.65rem] font-bold tracking-[0.15em] leading-tight">CIVIC<br/>PULSE</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-primary)] rounded-full group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a href="#cta" className="hidden md:inline-flex items-center px-5 py-2.5 bg-[var(--color-primary)] text-white rounded-full text-sm font-semibold hover:bg-[var(--color-primary-dark)] hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-[var(--color-primary)]/20">
          Join the Pulse
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="flex md:hidden flex-col gap-1.5 p-2" aria-label="Menu">
          <motion.span animate={mobileOpen ? { rotate: 45, y: 7 } : {}} className="block w-5 h-0.5 bg-[var(--color-text-main)] rounded-full" />
          <motion.span animate={mobileOpen ? { opacity: 0 } : {}} className="block w-5 h-0.5 bg-[var(--color-text-main)] rounded-full" />
          <motion.span animate={mobileOpen ? { rotate: -45, y: -7 } : {}} className="block w-5 h-0.5 bg-[var(--color-text-main)] rounded-full" />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-3 px-6 pb-5">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] py-2 transition-colors">
                  {l.label}
                </a>
              ))}
              <a href="#cta" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-6 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold mt-2">
                Join the Pulse
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
