import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const fadeUp = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.7 } }

function DotsGrid() {
  const [dots, setDots] = useState<boolean[]>(Array(40).fill(false).map(() => Math.random() > 0.5))

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        const next = [...prev]
        const idx = Math.floor(Math.random() * next.length)
        next[idx] = !next[idx]
        return next
      })
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-8 gap-1.5 mb-4">
      {dots.map((active, i) => (
        <div key={i} className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${active ? 'bg-white/90' : 'bg-white/30'}`} />
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section className="py-24 lg:py-32 bg-[var(--color-bg)]" id="about">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <motion.div {...fadeUp} className="mb-16">
          <span className="inline-block text-[0.8rem] tracking-wide font-medium text-[var(--color-primary-dark)] mb-4">About us</span>
          <h2 className="font-[var(--font-heading)] text-[clamp(2.5rem,5vw,3.5rem)] font-medium leading-tight">
            Making civic action <br/>rewarding and irresistible
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
          <motion.div {...fadeUp} transition={{ delay: 0.1, duration: 0.7 }} className="space-y-6 pt-4">
            <p className="text-[1.05rem] text-[var(--color-text-secondary)] leading-relaxed">
              Inspired by the UN-backed aWorld platform, CivicPulse transforms the habit loop of micro-rewards and social accountability — but applies it to urban civic life.
            </p>
            <p className="text-[1.05rem] text-[var(--color-text-secondary)] leading-relaxed">
              Every report you file, drive you join, quiz you complete, and neighbor you uplift earns points, builds streaks, and levels up your entire ward. This isn't volunteerism — it's a civic game your whole neighborhood plays together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Left Card: Image background with 70% */}
            <motion.div {...fadeUp} transition={{ delay: 0.15, duration: 0.7 }}
              className="rounded-[32px] p-6 flex flex-col justify-end min-h-[300px] text-white relative overflow-hidden group cursor-pointer aspect-square max-w-[320px] w-full mx-auto shadow-sm">
              <img src="/card-1.png" alt="Clean neighborhood park" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="relative z-10">
                <span className="font-[var(--font-body)] text-[5rem] font-medium leading-none block mb-1">70<span className="text-[2.5rem]">%</span></span>
                <span className="text-[0.9rem] leading-snug block opacity-90 font-medium tracking-wide">
                  Issues resolved<br/>in under a week
                </span>
              </div>
            </motion.div>

            {/* Middle Card: Grey/Blue background with dots */}
            <motion.div {...fadeUp} transition={{ delay: 0.25, duration: 0.7 }}
              className="bg-[linear-gradient(160deg,#1f2b3e,#151d2a)] border border-white/10 rounded-[32px] p-8 flex flex-col justify-between text-white min-h-[300px] relative overflow-hidden group cursor-pointer aspect-square max-w-[320px] w-full mx-auto shadow-[0_18px_45px_rgba(0,0,0,0.45)] text-center">
              <div className="relative z-10 pt-2">
                <span className="text-[1.05rem] leading-snug block font-medium">Track community<br/>actions in real time</span>
              </div>
               <div className="relative z-10 mt-auto pb-2 flex justify-center">
                <DotsGrid />
              </div>
            </motion.div>

            {/* Right Card: Light Green background with image inside */}
            <motion.div {...fadeUp} transition={{ delay: 0.35, duration: 0.7 }}
              className="bg-[linear-gradient(165deg,#16211b,#1e3425)] border border-emerald-300/20 rounded-[32px] p-4 flex flex-col min-h-[300px] relative overflow-hidden group cursor-pointer aspect-square max-w-[320px] w-full mx-auto shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
              <div className="h-[60%] w-full rounded-[24px] overflow-hidden relative mb-4">
                 <img src="/card-3.png" alt="Community garden" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="px-2 pt-2 text-[var(--color-text-light)] text-center mt-auto pb-4">
                 <span className="text-[0.95rem] leading-snug block font-medium">Build civic habits,<br/>grow your city</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
