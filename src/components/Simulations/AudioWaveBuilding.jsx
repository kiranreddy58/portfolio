import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

const BAR_COUNT = 16

export default function AudioWaveBuilding({ position = [0, 0, 0] }) {
  const barsRef = useRef([])

  useFrame((state) => {
    barsRef.current.forEach((bar, i) => {
      if (bar) {
        const t = state.clock.elapsedTime
        const height = 1 + Math.abs(Math.sin(t * 2 + i * 0.5)) * 3
        bar.scale.y = height
        bar.position.y = height / 2
      }
    })
  })

  const barColors = useMemo(() => {
    return Array.from({ length: BAR_COUNT }, (_, i) => {
      const t = i / BAR_COUNT
      const r = Math.floor(10 + t * 100)
      const g = Math.floor(50 + (1 - t) * 150)
      const b = Math.floor(200 + t * 55)
      return `rgb(${r},${g},${b})`
    })
  }, [])

  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[BAR_COUNT * 0.45 + 1, 0.5, 2]} />
        <meshStandardMaterial color="#12122a" emissive="#220044" emissiveIntensity={0.2} />
      </mesh>
      {/* Audio bars */}
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <mesh
          key={i}
          ref={el => { barsRef.current[i] = el }}
          position={[(i - BAR_COUNT / 2) * 0.45, 1, 0]}
        >
          <boxGeometry args={[0.35, 1, 1]} />
          <meshStandardMaterial
            color={barColors[i]}
            emissive={barColors[i]}
            emissiveIntensity={0.8}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
      <pointLight position={[0, 4, 0]} color="#a855f7" intensity={1.5} distance={10} />
    </group>
  )
}
