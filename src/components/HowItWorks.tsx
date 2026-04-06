import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    num: 1,
    title: 'Sign Up & Set Your Ward',
    body: 'Create your citizen profile in seconds. CivicPulse auto-detects your ward using GPS, connecting you instantly to your neighborhood\'s live issue map and community feed. Your civic journey starts now.',
  },
  {
    num: 2,
    title: 'Report, Learn & Volunteer',
    body: 'Snap photos of civic issues and AI will auto-tag them. Complete civic quizzes to sharpen your knowledge. RSVP for weekend cleaning drives. Every action earns XP and builds your civic streak.',
  },
  {
    num: 3,
    title: 'Earn XP & Unlock Badges',
    body: 'Every report, quiz, drive, and warmth post earns XP. Level up from Seed → Sapling → Tree → Guardian. Maintain daily streaks for bonus multipliers. Climb your ward\'s leaderboard and represent.',
  },
  {
    num: 4,
    title: 'Celebrate & Grow Together',
    body: 'Share wins on the community warmth feed. Toast your neighbors\' achievements. Watch your ward\'s collective impact dashboard grow. When your ward hits milestones, everyone celebrates together.',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-24 lg:py-32" id="how-it-works">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[var(--color-primary)] bg-[var(--color-primary)]/15 px-4 py-1.5 rounded-full mb-4">How It Works</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight">
              From download to <br/><em className="italic text-[var(--color-primary)]">community hero</em>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-[400px] text-base text-[var(--color-text-secondary)] leading-relaxed"
          >
            CivicPulse turns you from a passive resident into an active civic champion. Every action compounds into real neighborhood change.
          </motion.p>
        </div>

        <div className="flex flex-col">
          {steps.map((step, i) => {
            const isActive = active === i
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`border border-[var(--color-primary)]/10 border-b-0 last:border-b transition-colors duration-300 ${
                  i === 0 ? 'rounded-t-3xl' : ''
                } ${i === steps.length - 1 ? 'rounded-b-3xl' : ''} ${
                  isActive ? 'bg-[var(--color-bg-warm)]' : 'bg-[var(--color-bg)]'
                }`}
              >
                <button
                  onClick={() => setActive(isActive ? -1 : i)}
                  className="w-full flex items-center gap-6 px-8 py-7 cursor-pointer select-none text-left"
                >
                  <motion.div
                    animate={isActive ? { backgroundColor: 'var(--color-primary)', color: '#fff' } : { backgroundColor: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-[var(--font-heading)] text-lg font-bold shrink-0"
                  >
                    {step.num}
                  </motion.div>
                  <h3 className="font-[var(--font-heading)] text-lg font-semibold flex-1">{step.title}</h3>
                  <motion.div
                    animate={{ rotate: isActive ? 45 : 0, backgroundColor: isActive ? 'var(--color-primary-dark)' : 'var(--color-primary)' }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pl-[calc(40px+2rem+1.5rem)] pr-8 pb-7 text-[0.95rem] text-[var(--color-text-secondary)] leading-relaxed">
                        {step.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
