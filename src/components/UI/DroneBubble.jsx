import { motion, AnimatePresence } from 'framer-motion'

export default function DroneBubble({ message, isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '10px 20px',
            background: 'rgba(10, 15, 30, 0.88)',
            border: '1px solid rgba(0, 255, 255, 0.25)',
            borderRadius: 8,
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            color: 'rgba(255, 255, 255, 0.85)',
            zIndex: 200,
            maxWidth: 500,
            textAlign: 'center',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.08)',
          }}
        >
          <span style={{ color: '#00ffff', marginRight: 8, fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>AI ▸</span>
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
