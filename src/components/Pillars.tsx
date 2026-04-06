import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'

const pillars = [
  {
    num: '01',
    title: 'Issue Reporting',
    desc: 'Snap a photo, drop a pin — AI auto-classifies the issue. Track tickets from Open → In Progress → Resolved.',
    xp: '+25 XP per report',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
    ),
  },
  {
    num: '02',
    title: 'Gamification Engine',
    desc: 'XP for every action. Badge tiers from Seed → Sapling → Guardian. Daily streaks & ward leaderboards.',
    xp: 'Level up your ward',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
  },
  {
    num: '03',
    title: 'Civic Learning',
    desc: 'Quizzes, rights explainers, decision simulators with outcome feedback, and downloadable civic PDFs.',
    xp: '+15 XP per quiz',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
    ),
  },
  {
    num: '04',
    title: 'Cleaning Drives',
    desc: 'Create or join local drives. RSVP, map view, volunteer check-in with XP bonus. Be the change.',
    xp: '+50 XP per drive',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
    ),
  },
  {
    num: '05',
    title: 'Community Warmth Feed',
    desc: 'Neighborhood posts, upvotes, "neighbors helped" counter, and celebration toasts. Feel the love.',
    xp: '+10 XP per post',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
    ),
  },
]

interface PillarsProps {
  onVisible: () => void
}

export default function Pillars({ onVisible }: PillarsProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (inView) onVisible()
  }, [inView, onVisible])

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[var(--color-bg-warm)]" id="pillars">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[var(--color-primary)] bg-[var(--color-primary)]/15 px-4 py-1.5 rounded-full mb-4">Five Pillars</span>
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight">
            Everything your city <br/>needs in <em className="italic text-[var(--color-primary)]">one pulse</em>
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-[520px] mt-4">
            Five interconnected modules that create a complete civic engagement ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-[var(--color-bg)] rounded-3xl p-8 border border-[var(--color-primary)]/8 relative overflow-hidden cursor-pointer group"
            >
              {/* Top bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              {/* Glow */}
              <div className="absolute -top-[50%] -right-[50%] w-[200%] h-[200%] bg-radial-[at_30%_30%] from-[var(--color-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--color-text-muted)] mb-5 block">{p.num}</span>

              <div className="w-14 h-14 bg-[var(--color-primary)]/15 rounded-xl flex items-center justify-center text-[var(--color-primary)] mb-5 group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:scale-105 transition-all duration-300">
                {p.icon}
              </div>

              <h3 className="font-[var(--font-heading)] text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">{p.desc}</p>

              <span className="inline-block text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary)]/15 px-3.5 py-1.5 rounded-full">
                {p.xp}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
