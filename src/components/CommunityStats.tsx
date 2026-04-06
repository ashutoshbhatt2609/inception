import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, target])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { icon: '📍', value: 12847, label: 'Issues Reported' },
  { icon: '⚡', value: 8934, label: 'Issues Resolved' },
  { icon: '🧹', value: 342, label: 'Drives Completed' },
  { icon: '🏅', value: 4521, label: 'Badges Unlocked' },
]

const features = [
  { icon: '🗳️', label: 'Issue Tracking' },
  { icon: '🌿', label: 'Eco Drives' },
  { icon: '🔄', label: 'Live Updates' },
  { icon: '☀️', label: 'Community Feed' },
  { icon: '📊', label: 'Ward Analytics' },
]

export default function CommunityStats() {
  return (
    <section className="py-24 lg:py-32 bg-[var(--color-bg-dark)] text-[var(--color-text-light)] relative overflow-hidden" id="community">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--color-primary)]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[var(--color-accent-gold)]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)] grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[var(--color-primary-lighter)] bg-[var(--color-primary-lighter)]/15 px-4 py-1.5 rounded-full mb-4">Community Impact</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-tight mb-10">
              Power your city's <br/>future with <em className="italic text-[var(--color-primary-lighter)]">civic energy</em>
            </h2>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-dark rounded-2xl p-6 text-center cursor-pointer"
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <span className="font-[var(--font-heading)] text-3xl font-bold text-[var(--color-primary-lighter)] leading-tight block">
                  <AnimatedCounter target={s.value} />
                </span>
                <span className="text-xs text-white/50 mt-1 block">{s.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            {features.map(f => (
              <span key={f.label} className="glass-dark flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-white/70 hover:text-white hover:bg-white/12 transition-all duration-200 cursor-pointer">
                <span>{f.icon}</span>{f.label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/40 via-[var(--color-primary-lighter)]/20 to-[var(--color-bg-dark)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(163,201,150,0.5),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(74,124,63,0.4),transparent_50%)]" />

            {/* Decorative elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="w-48 h-48 rounded-full border border-white/10"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 rounded-full border border-white/15"
                />
                <div className="absolute inset-12 rounded-full bg-[var(--color-primary)]/30 backdrop-blur-md flex items-center justify-center">
                  <span className="text-5xl">🌿</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-5 right-5 text-4xl opacity-40">🏙️</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
