import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useKeyboard from '../../hooks/useKeyboard'
import useCityStore from '../../hooks/useCityStore'

const MOVE_SPEED = 15
const LOOK_SPEED = 0.002
const BOUNDARY = 120
const MIN_HEIGHT = 2
const MAX_HEIGHT = 60

export default function DroneControls() {
  const { camera, gl } = useThree()
  const keys = useKeyboard()
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const velocity = useRef(new THREE.Vector3())
  const isLocked = useRef(false)
  const cameraMode = useCityStore(s => s.cameraMode)
  
  useEffect(() => {
    // Set initial camera position
    camera.position.set(0, 30, 50)
    camera.lookAt(0, 0, 0)
    euler.current.setFromQuaternion(camera.quaternion)
  }, [camera])
  
  useEffect(() => {
    const canvas = gl.domElement
    
    const handleClick = () => {
      if (cameraMode === 'free') {
        canvas.requestPointerLock()
      }
    }
    
    const handleLockChange = () => {
      isLocked.current = document.pointerLockElement === canvas
    }
    
    const handleMouseMove = (e) => {
      if (!isLocked.current) return
      euler.current.y -= e.movementX * LOOK_SPEED
      euler.current.x -= e.movementY * LOOK_SPEED
      euler.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, euler.current.x))
    }
    
    canvas.addEventListener('click', handleClick)
    document.addEventListener('pointerlockchange', handleLockChange)
    document.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      canvas.removeEventListener('click', handleClick)
      document.removeEventListener('pointerlockchange', handleLockChange)
      document.removeEventListener('mousemove', handleMouseMove)
    }
  }, [gl, cameraMode])
  
  const lastModeRef = useRef(cameraMode)

  useFrame((_, delta) => {
    if (cameraMode !== 'free') {
      lastModeRef.current = cameraMode
      return
    }
    
    if (lastModeRef.current !== 'free') {
      // Synchronize controller euler angles with current camera orientation to prevent rotation snaps
      euler.current.setFromQuaternion(camera.quaternion)
      lastModeRef.current = 'free'
    }
    
    const speed = MOVE_SPEED * delta
    const direction = new THREE.Vector3()
    
    const forward = new THREE.Vector3(0, 0, -1).applyEuler(euler.current)
    const right = new THREE.Vector3(1, 0, 0).applyEuler(euler.current)
    
    if (keys.current.forward) direction.add(forward)
    if (keys.current.backward) direction.sub(forward)
    if (keys.current.right) direction.add(right)
    if (keys.current.left) direction.sub(right)
    if (keys.current.up) direction.y += 1
    if (keys.current.down) direction.y -= 1
    
    if (direction.length() > 0) {
      direction.normalize()
      velocity.current.lerp(direction.multiplyScalar(speed), 0.1)
    } else {
      velocity.current.multiplyScalar(0.9)
    }
    
    camera.position.add(velocity.current)
    
    // Clamp to boundaries
    camera.position.x = Math.max(-BOUNDARY, Math.min(BOUNDARY, camera.position.x))
    camera.position.z = Math.max(-BOUNDARY, Math.min(BOUNDARY, camera.position.z))
    camera.position.y = Math.max(MIN_HEIGHT, Math.min(MAX_HEIGHT, camera.position.y))
    
    camera.quaternion.setFromEuler(euler.current)
  })
  
  return null
}
