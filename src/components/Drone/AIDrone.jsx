import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'
import droneDialogue from '../../data/droneDialogue.json'
import { DISTRICTS } from '../../utils/cityLayout'

export default function AIDrone() {
  const droneRef = useRef()
  const rotorRefs = useRef([null, null, null, null])
  const { camera } = useThree()
  const cityEntered = useCityStore(s => s.cityEntered)
  const showDroneMessage = useCityStore(s => s.showDroneMessage)
  const clickDrone = useCityStore(s => s.clickDrone)
  const lastDistrictRef = useRef(null)

  // Target position (follows camera with offset)
  const targetPos = useRef(new THREE.Vector3())
  const currentPos = useRef(new THREE.Vector3(0, 30, 50))

  useFrame((state) => {
    if (!cityEntered || !droneRef.current) return

    // Calculate target position (offset from camera)
    const cameraDir = new THREE.Vector3()
    camera.getWorldDirection(cameraDir)
    const right = new THREE.Vector3().crossVectors(cameraDir, camera.up).normalize()

    targetPos.current.copy(camera.position)
      .add(right.multiplyScalar(2.5))
      .add(new THREE.Vector3(0, -1, 0))
      .add(cameraDir.multiplyScalar(3))

    // Smooth follow with spring physics
    currentPos.current.lerp(targetPos.current, 0.03)

    // Bobbing
    currentPos.current.y += Math.sin(state.clock.elapsedTime * 3) * 0.05

    droneRef.current.position.copy(currentPos.current)

    // Face camera direction
    droneRef.current.lookAt(
      currentPos.current.x + cameraDir.x,
      currentPos.current.y,
      currentPos.current.z + cameraDir.z
    )

    // Spin rotors
    rotorRefs.current.forEach(r => {
      if (r) r.rotation.y += 0.5
    })

    // Check proximity to districts for auto-messages
    const camPos = camera.position
    Object.entries(DISTRICTS).forEach(([id, district]) => {
      const [dx, , dz] = district.position
      const dist = Math.sqrt((camPos.x - dx) ** 2 + (camPos.z - dz) ** 2)
      if (dist < 18 && lastDistrictRef.current !== id) {
        lastDistrictRef.current = id
        const dialogue = droneDialogue[id]
        if (dialogue && dialogue.enter) {
          showDroneMessage(dialogue.enter)
        }
      }
    })
  })

  const handleClick = (e) => {
    e.stopPropagation()
    clickDrone()
  }

  if (!cityEntered) return null

  return (
    <group ref={droneRef} onClick={handleClick}>
      {/* Drone body */}
      <mesh>
        <boxGeometry args={[0.4, 0.15, 0.4]} />
        <meshStandardMaterial color="#1a2a3a" emissive="#00ccff" emissiveIntensity={0.5} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Center eye/light */}
      <mesh position={[0, -0.05, 0.2]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={3} />
      </mesh>
      {/* 4 rotor arms */}
      {[
        [0.3, 0.08, 0.3],
        [-0.3, 0.08, 0.3],
        [0.3, 0.08, -0.3],
        [-0.3, 0.08, -0.3],
      ].map((pos, i) => (
        <group key={i} position={pos}>
          {/* Arm */}
          <mesh>
            <boxGeometry args={[0.05, 0.03, 0.05]} />
            <meshStandardMaterial color="#2a2a4a" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Rotor disc */}
          <mesh ref={el => { rotorRefs.current[i] = el }} position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.01, 6]} />
            <meshStandardMaterial color="#334455" transparent opacity={0.4} />
          </mesh>
        </group>
      ))}
      {/* Drone light */}
      <pointLight color="#00ccff" intensity={0.5} distance={5} />
    </group>
  )
}
