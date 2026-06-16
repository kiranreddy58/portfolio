import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#0a0a0f',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      fontFamily: 'var(--font-display)',
    }}>
      <motion.div
        style={{
          width: 60,
          height: 60,
          border: '2px solid rgba(0, 255, 255, 0.2)',
          borderTop: '2px solid #00ffff',
          borderRadius: '50%',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <motion.p
        style={{
          marginTop: '1.5rem',
          color: 'rgba(0, 255, 255, 0.6)',
          fontSize: '0.8rem',
          letterSpacing: '0.3em',
          fontFamily: 'var(--font-mono)',
        }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        INITIALIZING CITY...
      </motion.p>
    </div>
  )
}
