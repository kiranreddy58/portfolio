import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

const STATUS_COLORS = [
  { color: '#00ff88', emissive: '#00ff44', label: 'OPERATIONAL', prediction: 'System Normal' },
  { color: '#ffaa00', emissive: '#ff8800', label: 'WARNING', prediction: 'Anomaly Detected — 73% risk' },
  { color: '#ff3344', emissive: '#ff0022', label: 'CRITICAL', prediction: 'Failure predicted in 2.3 hours — 98.05% confidence' },
]

export default function FactoryMachine({ position = [0, 0, 0] }) {
  const gearRef = useRef()
  const indicatorRef = useRef()
  const [statusIdx, setStatusIdx] = useState(0)
  const timerRef = useRef(0)

  useFrame((state, delta) => {
    // Rotate gear
    if (gearRef.current) {
      gearRef.current.rotation.z += delta * (statusIdx === 2 ? 0.3 : 1.5)
    }
    // Cycle status every 3 seconds
    timerRef.current += delta
    if (timerRef.current > 3) {
      timerRef.current = 0
      setStatusIdx(prev => (prev + 1) % 3)
    }
    // Update indicator color
    if (indicatorRef.current) {
      const s = STATUS_COLORS[statusIdx]
      indicatorRef.current.material.color.set(s.color)
      indicatorRef.current.material.emissive.set(s.emissive)
    }
  })

  return (
    <group position={position}>
      {/* Machine base */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3, 2, 2]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Gear */}
      <mesh ref={gearRef} position={[0, 2.5, 1.05]}>
        <torusGeometry args={[0.6, 0.1, 8, 6]} />
        <meshStandardMaterial color="#444466" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Status indicator */}
      <mesh ref={indicatorRef} position={[0, 2.8, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color={STATUS_COLORS[0].color}
          emissive={STATUS_COLORS[0].emissive}
          emissiveIntensity={2}
        />
      </mesh>
      {/* Indicator light */}
      <pointLight
        position={[0, 3, 0]}
        color={STATUS_COLORS[statusIdx].color}
        intensity={1}
        distance={8}
      />
    </group>
  )
}
