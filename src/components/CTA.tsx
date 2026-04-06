import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-24 lg:py-32" id="cta">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[var(--color-bg-warm)] border border-[var(--color-primary)]/10 rounded-3xl px-8 py-16 lg:px-16 lg:py-20 text-center relative overflow-hidden"
        >
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[radial-gradient(circle,var(--color-primary-glow),transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(74,124,63,0.05),transparent)] bg-[length:200%_100%] animate-[shimmer_4s_infinite] pointer-events-none" />

          <span className="text-sm font-semibold text-[var(--color-primary)] mb-5 block relative z-10">Ready to make a difference?</span>
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-tight mb-5 relative z-10">
            Your neighborhood <br/>is waiting for <em className="italic text-[var(--color-primary)]">you</em>
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-[500px] mx-auto mb-10 leading-relaxed relative z-10">
            Join thousands of citizens earning XP, unlocking badges, and making their cities better — one action at a time.
          </p>

          <form onSubmit={handleSubmit} className="relative z-10">
            <div className="flex flex-col sm:flex-row items-center gap-2 max-w-[480px] mx-auto bg-white rounded-full p-1.5 pl-6 border border-[var(--color-primary)]/10 focus-within:border-[var(--color-primary)] focus-within:shadow-[0_0_0_4px_var(--color-primary-glow)] transition-all">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required
                className="flex-1 border-none outline-none bg-transparent text-sm min-w-0 w-full sm:w-auto py-2" />
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold text-sm shadow-lg shadow-[var(--color-primary)]/20 hover:bg-[var(--color-primary-dark)] transition-colors">
                {submitted ? '🎉 You\'re in!' : 'Get Early Access'}
              </motion.button>
            </div>
          </form>
          <p className="text-sm text-[var(--color-text-muted)] mt-4 relative z-10">Free forever for citizens. No credit card required.</p>
        </motion.div>
      </div>
    </section>
  )
}
