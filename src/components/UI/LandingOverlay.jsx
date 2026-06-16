import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../../styles/landing.css'

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 4}s`,
  duration: `${3 + Math.random() * 3}s`,
}))

export default function LandingOverlay({ onEnter }) {
  const [exiting, setExiting] = useState(false)

  const handleEnter = () => {
    setExiting(true)
    setTimeout(() => onEnter(), 1200)
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="landing-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="landing-scanline" />
          <div className="landing-particles">
            {particles.map(p => (
              <div
                key={p.id}
                className="landing-particle"
                style={{
                  left: p.left,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          <motion.h1
            className="landing-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            KIRAN REDDY
          </motion.h1>

          <motion.p
            className="landing-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            AI ENGINEER &nbsp;|&nbsp; FULL STACK DEVELOPER &nbsp;|&nbsp; SIH FINALIST
          </motion.p>

          <motion.button
            className="landing-enter-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            onClick={handleEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            ENTER CITY
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
