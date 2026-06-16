import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

const ROUTES = [
  { start: [-1.5, 0.12, -1], end: [0, 0.12, 0] },
  { start: [0, 0.12, 0], end: [1.5, 0.12, 0.5] },
  { start: [0, 0.12, 0], end: [-0.5, 0.12, 1.5] },
  { start: [-1, 0.12, 1], end: [1, 0.12, -1] },
]

function RouteSegment({ start, end, index }) {
  const ref = useRef()
  const mid = useMemo(() => [
    (start[0] + end[0]) / 2,
    0.12,
    (start[2] + end[2]) / 2,
  ], [start, end])
  const length = useMemo(() => {
    return Math.sqrt((end[0]-start[0])**2 + (end[2]-start[2])**2)
  }, [start, end])
  const angle = useMemo(() => {
    return Math.atan2(end[0]-start[0], end[2]-start[2])
  }, [start, end])

  useFrame((state) => {
    if (ref.current) {
      const phase = (state.clock.elapsedTime * 0.5 + index * 0.8) % 3
      ref.current.material.emissiveIntensity = phase < 1 ? phase * 2 : Math.max(0, 2 - phase)
    }
  })

  return (
    <mesh ref={ref} position={mid} rotation={[0, angle, 0]}>
      <boxGeometry args={[0.08, 0.02, length]} />
      <meshStandardMaterial color="#00ff88" emissive="#00ff44" emissiveIntensity={0.5} transparent opacity={0.8} />
    </mesh>
  )
}

const MAP_BUILDING_HEIGHTS = [0.05, 0.25, 0.15, 0.2, 0.1]

export default function SafetyMap({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Map table */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[2.2, 2.5, 0.3, 8]} />
        <meshStandardMaterial color="#12122a" emissive="#003322" emissiveIntensity={0.15} />
      </mesh>
      {/* Map surface */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3.5, 0.05, 3.5]} />
        <meshStandardMaterial color="#0a1a15" emissive="#004433" emissiveIntensity={0.1} transparent opacity={0.9} />
      </mesh>
      {/* Mini buildings on map */}
      {[[-1, 1.2, -0.8], [0.8, 1.15, -0.5], [-0.5, 1.1, 1], [1.2, 1.2, 0.8], [0, 1.25, -1.2]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.3, 0.2 + MAP_BUILDING_HEIGHTS[i], 0.3]} />
          <meshStandardMaterial color="#1a2a3a" emissive="#003355" emissiveIntensity={0.3} />
        </mesh>
      ))}
      {/* Routes */}
      {ROUTES.map((r, i) => (
        <RouteSegment key={i} start={r.start} end={r.end} index={i} />
      ))}
      {/* Alert markers */}
      {[[-1.5, 1.3, -1], [1.5, 1.3, 0.5]].map((pos, i) => (
        <mesh key={`alert-${i}`} position={pos}>
          <coneGeometry args={[0.12, 0.25, 4]} />
          <meshStandardMaterial color="#ff4444" emissive="#ff2222" emissiveIntensity={2} />
        </mesh>
      ))}
      <pointLight position={[0, 2, 0]} color="#00ffaa" intensity={0.8} distance={5} />
    </group>
  )
}
