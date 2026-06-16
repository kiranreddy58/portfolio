import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'
import { TOUR_WAYPOINTS, SCROLL_WAYPOINTS } from '../../utils/cityLayout'
import gsap from 'gsap'

export default function CameraManager() {
  const { camera } = useThree()
  const cameraMode = useCityStore(s => s.cameraMode)
  const setCameraMode = useCityStore(s => s.setCameraMode)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const showDroneMessage = useCityStore(s => s.showDroneMessage)
  const nextTourStep = useCityStore(s => s.nextTourStep)
  const tourStep = useCityStore(s => s.tourStep)
  const tourActive = useCityStore(s => s.tourActive)
  const stopTour = useCityStore(s => s.stopTour)
  const scrollIndex = useCityStore(s => s.scrollIndex)
  
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0))
  const transitionActive = useRef(false)
  const tourTimerRef = useRef(null)

  // Initialize camera position on mount
  useEffect(() => {
    if (cameraMode === 'landing') {
      camera.position.set(0, 60, 95)
      lookAtTarget.current.set(0, 0, 0)
      camera.lookAt(lookAtTarget.current)
    }
  }, [camera, cameraMode])

  // Handle camera mode transitions
  useEffect(() => {
    if (cameraMode === 'entering' && !transitionActive.current) {
      transitionActive.current = true
      
      // Stop any active animations
      gsap.killTweensOf(camera.position)
      gsap.killTweensOf(lookAtTarget.current)
      
      const firstWaypoint = SCROLL_WAYPOINTS[0]
      
      // Animate camera from current orbit position down to starting scroll view
      gsap.to(camera.position, {
        x: firstWaypoint.camera[0],
        y: firstWaypoint.camera[1],
        z: firstWaypoint.camera[2],
        duration: 2.2,
        ease: 'power3.out',
        onComplete: () => {
          transitionActive.current = false
          setCameraMode('scroll')
        }
      })
      
      gsap.to(lookAtTarget.current, {
        x: firstWaypoint.lookAt[0],
        y: firstWaypoint.lookAt[1],
        z: firstWaypoint.lookAt[2],
        duration: 2.2,
        ease: 'power3.out'
      })
    }
  }, [cameraMode, setCameraMode, camera])

  const tempCamPos = useRef(new THREE.Vector3())
  const tempLookPos = useRef(new THREE.Vector3())

  // Handle Guided Tour steps (legacy compatibility or fallback)
  useEffect(() => {
    if (cameraMode !== 'tour' || !tourActive) {
      if (tourTimerRef.current) clearTimeout(tourTimerRef.current)
      return
    }

    const waypoint = TOUR_WAYPOINTS[tourStep]
    if (!waypoint) {
      stopTour()
      useCityStore.getState().showEasterEgg('🏆 Tour Completed! Explorer Badge Earned.')
      return
    }

    gsap.killTweensOf(camera.position)
    gsap.killTweensOf(lookAtTarget.current)

    const duration = waypoint.duration || 3.0
    
    gsap.to(camera.position, {
      x: waypoint.camera[0],
      y: waypoint.camera[1],
      z: waypoint.camera[2],
      duration: duration,
      ease: 'power2.inOut',
      onComplete: () => {
        showDroneMessage(waypoint.narration)
        tourTimerRef.current = setTimeout(() => {
          nextTourStep()
        }, 5500)
      }
    })

    gsap.to(lookAtTarget.current, {
      x: waypoint.lookAt[0],
      y: waypoint.lookAt[1],
      z: waypoint.lookAt[2],
      duration: duration,
      ease: 'power2.inOut'
    })

    return () => {
      if (tourTimerRef.current) clearTimeout(tourTimerRef.current)
    }
  }, [cameraMode, tourStep, tourActive, nextTourStep, stopTour, showDroneMessage, camera])

  // Continuous frame updates
  useFrame((state) => {
    if (cameraMode === 'landing') {
      // Slow circle orbit around the city center
      const angle = state.clock.elapsedTime * 0.04
      camera.position.x = Math.sin(angle) * 110
      camera.position.z = Math.cos(angle) * 110
      camera.position.y = 55
      
      lookAtTarget.current.set(0, 2, 0)
      camera.lookAt(lookAtTarget.current)
    } else if (cameraMode === 'scroll') {
      // Direct scroll interpolation with smoothing (inertia)
      const scrollProgress = useCityStore.getState().scrollProgress
      const maxIdx = SCROLL_WAYPOINTS.length - 1
      const progress = Math.max(0, Math.min(maxIdx, scrollProgress))
      
      const idx = Math.floor(progress)
      const nextIdx = Math.min(maxIdx, idx + 1)
      const t = progress - idx
      
      const wp1 = SCROLL_WAYPOINTS[idx]
      const wp2 = SCROLL_WAYPOINTS[nextIdx]
      
      if (wp1 && wp2) {
        // Linear interpolation of position coordinates
        const targetCamX = wp1.camera[0] + (wp2.camera[0] - wp1.camera[0]) * t
        const targetCamY = wp1.camera[1] + (wp2.camera[1] - wp1.camera[1]) * t
        const targetCamZ = wp1.camera[2] + (wp2.camera[2] - wp1.camera[2]) * t
        
        // Linear interpolation of lookAt targets
        const targetLookX = wp1.lookAt[0] + (wp2.lookAt[0] - wp1.lookAt[0]) * t
        const targetLookY = wp1.lookAt[1] + (wp2.lookAt[1] - wp1.lookAt[1]) * t
        const targetLookZ = wp1.lookAt[2] + (wp2.lookAt[2] - wp1.lookAt[2]) * t
        
        // LERP camera position and lookAtTarget for organic momentum/dampening
        camera.position.lerp(tempCamPos.current.set(targetCamX, targetCamY, targetCamZ), 0.07)
        lookAtTarget.current.lerp(tempLookPos.current.set(targetLookX, targetLookY, targetLookZ), 0.07)
        camera.lookAt(lookAtTarget.current)
      }
    } else if (cameraMode !== 'free') {
      // Look at the animated target
      camera.lookAt(lookAtTarget.current)
    }
  })

  return null
}
