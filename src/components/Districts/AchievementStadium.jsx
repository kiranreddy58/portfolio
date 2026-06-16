import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'

const DISTRICT_POS = [40, 0, 40]

function FloatingTrophy() {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3
      ref.current.position.y = 12 + Math.sin(state.clock.elapsedTime * 0.8) * 0.5
    }
  })
  return (
    <group ref={ref} position={[0, 12, 0]}>
      {/* Trophy cup */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.8, 0.4, 1.5, 8]} />
        <meshStandardMaterial color="#ffd700" emissive="#ffaa00" emissiveIntensity={1.5} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Trophy base */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 0.5, 8]} />
        <meshStandardMaterial color="#ffd700" emissive="#cc8800" emissiveIntensity={1} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Trophy stem */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 8]} />
        <meshStandardMaterial color="#ffd700" emissive="#cc8800" emissiveIntensity={0.8} metalness={0.9} roughness={0.1} />
      </mesh>
      <pointLight color="#ffd700" intensity={3} distance={15} />
    </group>
  )
}

function Spotlight({ position, target }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const angle = state.clock.elapsedTime * 0.5 + position[0]
      ref.current.position.x = position[0] + Math.sin(angle) * 2
      ref.current.position.z = position[2] + Math.cos(angle) * 2
    }
  })
  return (
    <spotLight
      ref={ref}
      position={position}
      target-position={target}
      angle={0.3}
      penumbra={0.5}
      color="#ffd700"
      intensity={2}
      distance={30}
    />
  )
}

export default function AchievementStadium() {
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('achievement-stadium')
  }

  return (
    <group position={DISTRICT_POS}>
      {/* Stadium oval base */}
      <mesh position={[0, 1.5, 0]} onClick={handleClick}>
        <cylinderGeometry args={[12, 14, 3, 16, 1, true]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#151530"}
          emissive={isLight ? "#ffaa00" : "#332200"}
          emissiveIntensity={isLight ? 0.3 : 0.15}
          side={2}
        />
      </mesh>
      {/* Stadium floor */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[12, 16]} />
        <meshStandardMaterial
          color={isLight ? "#ecfdf5" : "#0a1a0a"}
          emissive={isLight ? "#10b981" : "#003300"}
          emissiveIntensity={isLight ? 0.2 : 0.1}
        />
      </mesh>
      {/* Tiered seating (rings) */}
      {[0, 1, 2].map(tier => (
        <mesh key={tier} position={[0, 2 + tier * 1.5, 0]}>
          <cylinderGeometry args={[13 + tier, 13 + tier, 1, 16, 1, true]} />
          <meshStandardMaterial
            color={isLight ? "#cbd5e1" : "#1a1a30"}
            emissive={isLight ? "#ffaa00" : "#221100"}
            emissiveIntensity={isLight ? 0.2 : 0.08}
            side={2}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
      {/* Trophy */}
      <FloatingTrophy />
      {/* Spotlights */}
      <Spotlight position={[-10, 15, -10]} target={[0, 12, 0]} />
      <Spotlight position={[10, 15, 10]} target={[0, 12, 0]} />
      {/* District label */}
      <Html position={[0, 18, 0]} center distanceFactor={30}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: isLight ? 'rgba(194, 120, 3, 0.85)' : 'rgba(255,215,0,0.4)',
          letterSpacing: '0.2em',
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}>
          ACHIEVEMENT ARENA
        </div>
      </Html>
      <pointLight position={[0, 5, 0]} color="#ffaa00" intensity={1} distance={20} />
    </group>
  )
}
