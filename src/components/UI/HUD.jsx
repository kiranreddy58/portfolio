import { motion } from 'framer-motion'
import useCityStore from '../../hooks/useCityStore'

export default function HUD({ visitedCount, totalDistricts, showTourButton, onStartTour }) {
  const theme = useCityStore(s => s.theme)
  const toggleTheme = useCityStore(s => s.toggleTheme)

  return (
    <>
      {/* Theme Toggle Button - top left */}
      <motion.button
        aria-label="Toggle light/dark theme"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={toggleTheme}
        style={{
          position: 'fixed',
          top: 20,
          left: 20,
          padding: '10px 20px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
          color: 'var(--cyan)',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--hologram-border)',
          borderRadius: 4,
          cursor: 'pointer',
          zIndex: 100,
          transition: 'all 0.3s',
          textShadow: theme === 'dark' ? '0 0 8px var(--cyan)' : 'none',
          boxShadow: '0 0 10px rgba(0, 255, 255, 0.05)',
        }}
        whileHover={{
          scale: 1.05,
          background: 'rgba(255, 255, 255, 0.1)',
          boxShadow: '0 0 15px var(--hologram-border)',
        }}
      >
        {theme === 'dark' ? '☼ LIGHT THEME' : '☾ DARK THEME'}
      </motion.button>

      {/* Controls hint - bottom left */}
      <motion.div
        role="region"
        aria-label="Controls guide"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        style={{
          position: 'fixed',
          bottom: 20,
          left: 20,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
          color: 'var(--cyan)',
          lineHeight: 1.8,
          zIndex: 100,
          userSelect: 'none',
          textShadow: theme === 'dark' ? '0 0 5px rgba(0, 255, 255, 0.2)' : 'none',
        }}
      >
        <div>SCROLL — Explore City</div>
        <div>~ — Cyberpunk Terminal</div>
      </motion.div>

      {/* Illumination progress - top right */}
      <motion.div
        role="region"
        aria-label="City illumination status"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 20,
          right: 20,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
          color: 'var(--cyan)',
          zIndex: 100,
          textAlign: 'right',
          userSelect: 'none',
          textShadow: theme === 'dark' ? '0 0 5px rgba(0, 255, 255, 0.2)' : 'none',
        }}
      >
        <div style={{ marginBottom: 4 }}>CITY ILLUMINATION</div>
        <div
          role="progressbar"
          aria-valuenow={visitedCount}
          aria-valuemin="0"
          aria-valuemax={totalDistricts}
          aria-label="District exploration progress"
          style={{
            width: 140,
            height: 6,
            background: 'rgba(0, 255, 255, 0.1)',
            borderRadius: 3,
            overflow: 'hidden',
            marginLeft: 'auto',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00ffff, #0ea5e9)',
              borderRadius: 3,
            }}
            animate={{ width: `${(visitedCount / totalDistricts) * 100}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
        <div style={{ marginTop: 6, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{visitedCount}/{totalDistricts} DISTRICTS</div>
      </motion.div>

      {/* Tour button - bottom right */}
      {showTourButton && (
        <motion.button
          aria-label="Start guided tour"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          onClick={onStartTour}
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            padding: '12px 24px',
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            letterSpacing: '0.15em',
            color: '#00ffff',
            background: 'rgba(0, 255, 255, 0.08)',
            border: '1px solid rgba(0, 255, 255, 0.3)',
            borderRadius: 4,
            cursor: 'pointer',
            zIndex: 100,
            transition: 'all 0.3s',
          }}
          whileHover={{
            background: 'rgba(0, 255, 255, 0.15)',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.2)',
          }}
        >
          ▶ GUIDED TOUR
        </motion.button>
      )}
    </>
  )
}
