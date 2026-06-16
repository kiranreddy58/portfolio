import { useState, useEffect, Suspense, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import useCityStore from './hooks/useCityStore'
import useEasterEggs from './hooks/useEasterEggs'

// UI Overlays
import LandingOverlay from './components/UI/LandingOverlay'
import LoadingScreen from './components/UI/LoadingScreen'
import CyberpunkTerminal from './components/UI/CyberpunkTerminal'
import HUD from './components/UI/HUD'
import EasterEggToast from './components/UI/EasterEggToast'
import ScrollContainer from './components/UI/ScrollContainer'
import ScrollCard from './components/UI/ScrollCard'

// 3D Scene
import CityScene from './components/CityScene'

export default function App() {
  const [loading, setLoading] = useState(true)
  useEasterEggs()
  const cityEntered = useCityStore(s => s.cityEntered)
  const enterCity = useCityStore(s => s.enterCity)
  const terminalOpen = useCityStore(s => s.terminalOpen)
  const toggleTerminal = useCityStore(s => s.toggleTerminal)
  const visitedDistricts = useCityStore(s => s.visitedDistricts)
  const totalDistricts = useCityStore(s => s.totalDistricts)
  const easterEggMessage = useCityStore(s => s.easterEggMessage)
  const easterEggVisible = useCityStore(s => s.easterEggVisible)
  const tourActive = useCityStore(s => s.tourActive)
  const startTour = useCityStore(s => s.startTour)
  const cameraMode = useCityStore(s => s.cameraMode)
  const theme = useCityStore(s => s.theme)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  // Handle light/dark theme class on document element
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme')
    } else {
      document.documentElement.classList.remove('light-theme')
    }
  }, [theme])

  // Handle body/html overflow based on cityEntered
  useEffect(() => {
    if (cityEntered) {
      document.documentElement.classList.add('city-entered')
      document.body.classList.add('city-entered')
    } else {
      document.documentElement.classList.remove('city-entered')
      document.body.classList.remove('city-entered')
    }
  }, [cityEntered])

  // Global keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Tilde key toggles terminal
      if (e.key === '`' || e.key === '~') {
        e.preventDefault()
        toggleTerminal()
      }
      // ESC closes things
      if (e.key === 'Escape') {
        if (terminalOpen) {
          toggleTerminal()
        } else {
          deselectBuilding()
          // Exit pointer lock
          if (document.pointerLockElement) {
            document.exitPointerLock()
          }
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleTerminal, terminalOpen, deselectBuilding])

  const selectBuilding = useCityStore(s => s.selectBuilding)

  const handleTerminalNavigate = useCallback((command) => {
    if (command === 'tour') {
      startTour()
    } else if (command === 'about') {
      selectBuilding({ id: 'ai-core', position: [0, 12, 0], cameraOffset: [12, 8, 16] })
    } else if (command === 'skills') {
      selectBuilding({ id: 'skills', position: [0, 40, 0], cameraOffset: [0, 15, 20] })
    } else if (command === 'projects') {
      selectBuilding({ id: 'ai-research', position: [40, 0, -30], cameraOffset: [0, 15, 25] })
    } else if (command === 'experience') {
      selectBuilding({ id: 'experience', position: [-40, 0, 30], cameraOffset: [0, 18, 25] })
    } else if (command === 'achievements') {
      selectBuilding({ id: 'achievement-stadium', position: [40, 0, 40], cameraOffset: [0, 18, 25] })
    }
  }, [startTour, selectBuilding])

  if (loading) return <LoadingScreen />

  return (
    <>
      {/* Dummy Scroll Wrapper to capture native scroll */}
      {cityEntered && <ScrollContainer />}

      {/* Landing overlay */}
      {!cityEntered && <LandingOverlay onEnter={enterCity} />}

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 50, 80], fov: 60, near: 0.1, far: 300 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        style={{ position: 'fixed', inset: 0 }}
      >
        <color attach="background" args={[theme === 'dark' ? '#050510' : '#eef4fc']} />
        <Suspense fallback={null}>
          <CityScene />
        </Suspense>
      </Canvas>

      {/* UI Overlays - only after entering city */}
      {cityEntered && (
        <>
          <HUD
            visitedCount={visitedDistricts.size}
            totalDistricts={totalDistricts}
            showTourButton={false}
            onStartTour={startTour}
          />
          <ScrollCard />
          <CyberpunkTerminal
            isOpen={terminalOpen}
            onClose={toggleTerminal}
            onNavigate={handleTerminalNavigate}
          />
          <EasterEggToast message={easterEggMessage} isVisible={easterEggVisible} />
        </>
      )}
    </>
  )
}
