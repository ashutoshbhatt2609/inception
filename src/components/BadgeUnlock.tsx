import { motion, AnimatePresence } from 'framer-motion'

interface BadgeUnlockProps {
  show: boolean
  onDismiss: () => void
}

export default function BadgeUnlock({ show, onDismiss }: BadgeUnlockProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[var(--color-bg-dark)]/60 backdrop-blur-md"
          onClick={onDismiss}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={e => e.stopPropagation()}
            className="bg-[var(--color-bg)] rounded-3xl px-12 py-10 text-center relative overflow-hidden max-w-[380px] mx-4"
          >
            <div className="absolute -top-[40%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(196,162,101,0.3),transparent_70%)] pointer-events-none" />

            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: [0, 1.3, 1], rotate: [-30, 10, 0] }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-6xl mb-4"
            >🌱</motion.div>

            <h3 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-accent-gold)] mb-2">Badge Unlocked!</h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-8">
              You've earned the <strong>Seed</strong> badge — your civic journey begins!
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onDismiss}
              className="w-full py-3.5 bg-[var(--color-primary)] text-white rounded-full font-semibold shadow-lg shadow-[var(--color-primary)]/20 hover:bg-[var(--color-primary-dark)] transition-colors"
            >
              Awesome!
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
