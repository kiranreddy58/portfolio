import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

function Book({ index, total }) {
  const ref = useRef()
  const offset = (index / total) * Math.PI * 2
  const color = useMemo(() => {
    const colors = ['#0ea5e9', '#a855f7', '#00ffff', '#ff6b9d']
    return colors[index % colors.length]
  }, [index])

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.5 + offset
      ref.current.position.x = Math.cos(t) * 2
      ref.current.position.z = Math.sin(t) * 2
      ref.current.position.y = 2.5 + Math.sin(t * 2) * 0.3
      ref.current.rotation.y = -t
    }
  })

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[0.6, 0.8, 0.1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>
      {/* Pages */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.55, 0.75, 0.02]} />
        <meshStandardMaterial color="#ccccdd" emissive="#aaaacc" emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

export default function FloatingBooks({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Pedestal */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[1.5, 2, 1, 6]} />
        <meshStandardMaterial color="#12122a" emissive="#0044aa" emissiveIntensity={0.2} />
      </mesh>
      {/* Books */}
      {[0, 1, 2, 3].map(i => (
        <Book key={i} index={i} total={4} />
      ))}
      {/* Center glow */}
      <pointLight position={[0, 2.5, 0]} color="#0ea5e9" intensity={1} distance={6} />
    </group>
  )
}
