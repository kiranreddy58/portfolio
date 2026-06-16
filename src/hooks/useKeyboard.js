import { useEffect, useRef } from 'react'

export default function useKeyboard() {
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
  })

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.code) {
        case 'KeyW': case 'ArrowUp': keys.current.forward = true; break
        case 'KeyS': case 'ArrowDown': keys.current.backward = true; break
        case 'KeyA': case 'ArrowLeft': keys.current.left = true; break
        case 'KeyD': case 'ArrowRight': keys.current.right = true; break
        case 'Space': keys.current.up = true; break
        case 'ShiftLeft': keys.current.down = true; break
      }
    }

    const handleKeyUp = (e) => {
      switch (e.code) {
        case 'KeyW': case 'ArrowUp': keys.current.forward = false; break
        case 'KeyS': case 'ArrowDown': keys.current.backward = false; break
        case 'KeyA': case 'ArrowLeft': keys.current.left = false; break
        case 'KeyD': case 'ArrowRight': keys.current.right = false; break
        case 'Space': keys.current.up = false; break
        case 'ShiftLeft': keys.current.down = false; break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  return keys
}
