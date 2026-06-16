import { motion, AnimatePresence } from 'framer-motion'

export default function EasterEggToast({ message, isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ type: 'spring', damping: 20 }}
          style={{
            position: 'fixed',
            top: 80,
            right: 20,
            padding: '12px 20px',
            background: 'rgba(10, 15, 30, 0.9)',
            border: '1px solid rgba(255, 215, 0, 0.4)',
            borderRadius: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: '#ffd700',
            zIndex: 1100,
            boxShadow: '0 0 30px rgba(255, 215, 0, 0.15)',
            maxWidth: 300,
          }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
