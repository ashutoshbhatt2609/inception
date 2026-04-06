import { motion, AnimatePresence } from 'framer-motion'

interface XPToastProps {
  show: boolean
  message: string
}

export default function XPToast({ show, message }: XPToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed bottom-8 right-8 z-[9999]"
        >
          <div className="flex items-center gap-3 bg-[var(--color-primary)] text-white px-6 py-4 rounded-full shadow-[0_8px_30px_rgba(74,124,63,0.4)] font-semibold">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.4, 1] }}
              transition={{ duration: 0.5 }}
              className="text-xl"
            >⚡</motion.span>
            <span>{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
