import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] as const },
})

export default function Hero() {
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = particlesRef.current
    if (!container) return
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div')
      p.className = 'absolute rounded-full bg-[var(--color-primary-lighter)]'
      p.style.left = `${Math.random() * 100}%`
      p.style.top = `${Math.random() * 100}%`
      const size = 4 + Math.random() * 6
      p.style.width = `${size}px`
      p.style.height = `${size}px`
      p.style.animation = `particle-float ${6 + Math.random() * 6}s ${Math.random() * 8}s infinite`
      p.style.opacity = '0'
      container.appendChild(p)
    }
  }, [])

  const avatars = [
    { bg: '#0ea5e9', letter: 'A' },
    { bg: '#0284c7', letter: 'M' },
    { bg: '#0369a1', letter: 'R' },
    { bg: '#0f766e', letter: 'S' },
    { bg: '#0b4f6d', letter: 'K' },
  ]

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden" id="hero">
      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Ambient glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--color-primary)]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[var(--color-accent-gold)]/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left — Text */}
        <div className="order-2 lg:order-1">
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] mb-8">
            <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-[dot-pulse_2s_infinite]" />
            Your neighborhood, gamified
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="font-[var(--font-heading)] text-[clamp(2.6rem,5.5vw,4.2rem)] font-semibold leading-[1.08] tracking-tight mb-8">
            Turn everyday <br />civic action into <br />
            <span className="relative inline-block text-[var(--color-primary-dark)]">
              community power
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.35)} className="text-lg leading-relaxed text-[var(--color-text-secondary)] max-w-[500px] mb-8">
            Report issues, join cleaning drives, earn XP, unlock badges, and climb your ward leaderboard — all while making your city genuinely better.
          </motion.p>

          <motion.div {...fadeUp(0.45)} className="flex items-center gap-4 flex-wrap mb-8">
            <a href="#cta" className="inline-flex items-center gap-2 px-7 py-4 bg-[var(--color-primary)] text-white rounded-full font-semibold shadow-lg shadow-[var(--color-primary)]/25 hover:bg-[var(--color-primary-dark)] hover:-translate-y-0.5 transition-all duration-300">
              Get Started Free
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <a href="#how-it-works" className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold border border-[var(--color-primary)]/15 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] hover:-translate-y-0.5 transition-all duration-300">
              See How It Works
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.55)} className="flex items-center gap-3">
            <div className="flex">
              {avatars.map((a, i) => (
                <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-[var(--color-bg)] -ml-2 first:ml-0" style={{ background: a.bg }}>
                  {a.letter}
                </div>
              ))}
            </div>
            <span className="text-sm text-[var(--color-text-muted)]">2,847 citizens already taking action</span>
          </motion.div>
        </div>

        {/* Right — Globe Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="order-1 lg:order-2 relative flex items-center justify-center"
        >
          {/* Outer glow behind globe */}
          <div className="absolute w-[85%] aspect-square rounded-full bg-[var(--color-primary)]/10 blur-[60px] animate-[glow-breathe_4s_ease-in-out_infinite]" />

          {/* Rotating ring 1 */}
          <div className="absolute w-[105%] aspect-square rounded-full border border-[var(--color-primary)]/8 animate-[ring-rotate_25s_linear_infinite]" />
          {/* Rotating ring 2 */}
          <div className="absolute w-[115%] aspect-square rounded-full border border-dashed border-[var(--color-primary)]/5 animate-[ring-rotate_35s_linear_infinite_reverse]" />

          {/* Globe image */}
          <motion.div
            className="relative z-10 w-[80%] max-w-[460px] drop-shadow-[0_20px_60px_rgba(56,189,248,0.35)]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.img
              src="/civic-globe.png"
              alt="CivicPulse community globe"
              // mix-blend-multiply hides the beige background. rounded-full clips any edges.
              className="w-full h-auto rounded-full mix-blend-multiply object-cover"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Floating stat badge — top right */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[5%] right-[0%] glass flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-lg z-20"
          >
            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)] font-bold">
              1st
            </div>
            <div>
              <span className="font-[var(--font-heading)] text-xl font-bold text-[var(--color-primary)] leading-none block"></span>
              <span className="text-[0.7rem] text-[var(--color-text-muted)] leading-tight block">Leading this week</span>
            </div>
          </motion.div>

          {/* Floating stat badge — bottom left */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, delay: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[8%] left-[0%] glass flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-lg z-20"
          >
            <div className="w-10 h-10 rounded-full bg-[var(--color-accent-gold)]/20 flex items-center justify-center text-[var(--color-accent-gold)] font-bold">
              +XP
            </div>
            <div>
              <span className="font-[var(--font-heading)] text-2xl font-bold text-[var(--color-primary)] leading-none block">245</span>
              <span className="text-[0.7rem] text-[var(--color-text-muted)] leading-tight block">Actions today</span>
            </div>
          </motion.div>

          {/* Floating mini badge — mid right */}
          <motion.div
            animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
            transition={{ duration: 4, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[40%] right-[-5%] glass px-3 py-2 rounded-xl shadow-md z-20 text-sm font-semibold text-[var(--color-primary)]"
          >
            Pothole fixed
          </motion.div>

          {/* Floating mini badge — mid left */}
          <motion.div
            animate={{ y: [0, -8, 0], x: [0, -5, 0] }}
            transition={{ duration: 4.5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[55%] left-[-3%] glass px-3 py-2 rounded-xl shadow-md z-20 text-sm font-semibold text-[var(--color-accent-gold)]"
          >
            Tree planted
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-0.5 h-10 bg-gradient-to-b from-[var(--color-primary)] to-transparent rounded-full animate-[scroll-pulse_2s_infinite]" />
      </div>
    </section>
  )
}
