import { useEffect, useRef } from 'react'
import useCityStore from './useCityStore'

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA',
]

export default function useEasterEggs() {
  const showEasterEgg = useCityStore(s => s.showEasterEgg)
  const cityEntered = useCityStore(s => s.cityEntered)
  const showDroneMessage = useCityStore(s => s.showDroneMessage)
  const konamiIdx = useRef(0)
  const konamiDone = useRef(false)
  const idleTimer = useRef(null)
  const idleFired = useRef(false)

  useEffect(() => {
    if (!cityEntered) return

    const handleKeyDown = (e) => {
      // Reset idle timer
      if (idleTimer.current) clearTimeout(idleTimer.current)
      idleFired.current = false
      idleTimer.current = setTimeout(() => {
        if (!idleFired.current) {
          idleFired.current = true
          showDroneMessage('Still here? Try pressing ~ for the terminal, or H for more info about nearby buildings.')
        }
      }, 30000)

      // Konami code detection
      if (!konamiDone.current) {
        if (e.code === KONAMI_CODE[konamiIdx.current]) {
          konamiIdx.current++
          if (konamiIdx.current === KONAMI_CODE.length) {
            konamiDone.current = true
            showEasterEgg('🎮 You found the hidden code! Konami approves.')
          }
        } else {
          konamiIdx.current = 0
        }
      }

      // H key - show drone context message
      if (e.code === 'KeyH' && !e.ctrlKey && !e.altKey) {
        // The drone proximity detection handles context,
        // but pressing H when no district is nearby shows a generic tip
        showDroneMessage('Press ~ to open the terminal. Double-click any building to zoom in.')
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    // Start initial idle timer
    idleTimer.current = setTimeout(() => {
      if (!idleFired.current) {
        idleFired.current = true
        showDroneMessage('Still here? Try pressing ~ for the terminal, or H for more info about nearby buildings.')
      }
    }, 30000)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [cityEntered, showEasterEgg, showDroneMessage])
}
