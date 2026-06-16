import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'

const HIGHWAY_POINTS = [
  [-30, 0.1, 0],     // Education
  [-15, 0.1, -5],    // bend
  [0, 0.1, -10],     // center path
  [0, 0.1, 0],       // AI Core
  [20, 0.1, -15],    // bend to AI Research
  [40, 0.1, -30],    // AI Research
]

const HIGHWAY_POINTS_2 = [
  [0, 0.1, 0],       // AI Core
  [-20, 0.1, 15],    // bend
  [-40, 0.1, 30],    // Experience
]

const HIGHWAY_POINTS_3 = [
  [0, 0.1, 0],       // AI Core
  [20, 0.1, 20],     // bend
  [40, 0.1, 40],     // Achievement
]

// Simple glowing road lines
function SimpleRoad({ points, width = 2.5 }) {
  const ref = useRef()
  const brightness = useCityStore(s => s.cityBrightness)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.2 + brightness * 0.6 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1
    }
  })
  
  // Create simple road segments between consecutive points
  const segments = useMemo(() => {
    const segs = []
    for (let i = 0; i < points.length - 1; i++) {
      const start = new THREE.Vector3(...points[i])
      const end = new THREE.Vector3(...points[i + 1])
      const mid = start.clone().add(end).multiplyScalar(0.5)
      const length = start.distanceTo(end)
      const angle = Math.atan2(end.x - start.x, end.z - start.z)
      segs.push({ position: [mid.x, 0.05, mid.z], length, angle })
    }
    return segs
  }, [points])
  
  return (
    <group>
      {segments.map((seg, i) => (
        <mesh
          key={i}
          ref={i === 0 ? ref : undefined}
          position={seg.position}
          rotation={[0, seg.angle, 0]}
        >
          <boxGeometry args={[width, 0.02, seg.length]} />
          <meshStandardMaterial
            color={isLight ? "#cbd5e1" : "#0a1628"}
            emissive={isLight ? "#38bdf8" : "#0066ff"}
            emissiveIntensity={isLight ? 0.6 : 0.3}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
      {/* Center glow line */}
      {segments.map((seg, i) => (
        <mesh
          key={`glow-${i}`}
          position={[seg.position[0], 0.08, seg.position[2]]}
          rotation={[0, seg.angle, 0]}
        >
          <boxGeometry args={[0.15, 0.02, seg.length]} />
          <meshStandardMaterial
            color={isLight ? "#0284c7" : "#00d4ff"}
            emissive={isLight ? "#0284c7" : "#00d4ff"}
            emissiveIntensity={isLight ? 1.5 : 1}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function DataHighway() {
  return (
    <group>
      <SimpleRoad points={HIGHWAY_POINTS} />
      <SimpleRoad points={HIGHWAY_POINTS_2} />
      <SimpleRoad points={HIGHWAY_POINTS_3} />
      {/* Cross road for certification highway */}
      <SimpleRoad points={[[-30, 0.1, -50], [0, 0.1, -50], [30, 0.1, -50]]} />
      {/* Software dev connector */}
      <SimpleRoad points={[[0, 0.1, -10], [-20, 0.1, -20], [-40, 0.1, -30]]} />
    </group>
  )
}
