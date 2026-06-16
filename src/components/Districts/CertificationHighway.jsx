import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useTexture } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'
import certifications from '../../data/certifications.json'
import '../../styles/hologram.css'

const DISTRICT_POS = [0, 0, -50]

function Billboard({ cert, position, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef()
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  const isSelected = selectedBuilding && selectedBuilding.id === cert.id
  const active = hovered || isSelected

  // Load badge texture from public/badges directory
  const badgeTexture = useTexture(cert.image)

  useFrame((state) => {
    if (ref.current) {
      // Subtle floating animation
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.3
    }
  })

  return (
    <group ref={ref} position={position}>
      {/* Billboard pole */}
      <mesh position={[0, -3.5, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 7, 8]} />
        <meshStandardMaterial
          color={isLight ? "#94a3b8" : "#222240"}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      
      {/* Billboard screen base */}
      <mesh
        onPointerOver={() => { setHovered(true); visitDistrict('certification-highway') }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[4.2, 4.2, 0.2]} />
        <meshStandardMaterial
          color={isLight ? '#e0e8f5' : '#0a1628'}
          emissive={cert.color || '#0066ff'}
          emissiveIntensity={active ? (isLight ? 1.0 : 0.8) : 0.2}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Badge Image Texture mapping on the front face */}
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[3.9, 3.9]} />
        <meshBasicMaterial map={badgeTexture} transparent />
      </mesh>

      {active && <pointLight position={[0, 0, 2.5]} color={cert.color || '#0066ff'} intensity={2.5} distance={10} />}
    </group>
  )
}

export default function CertificationHighway() {
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  return (
    <group position={DISTRICT_POS}>
      {/* Road segment */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 8]} />
        <meshStandardMaterial
          color={isLight ? '#cbd5e1' : '#0a1020'}
          emissive={isLight ? '#38bdf8' : '#001133'}
          emissiveIntensity={isLight ? 0.45 : 0.15}
          transparent
          opacity={0.6}
        />
      </mesh>
      <Html position={[0, 10, 0]} center distanceFactor={35}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          color: isLight ? 'rgba(0, 102, 170, 0.75)' : 'rgba(0,255,255,0.4)',
          letterSpacing: '0.2em',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          textShadow: isLight ? 'none' : '0 0 10px rgba(0,255,255,0.3)'
        }}>
          BADGES
        </div>
      </Html>
      {/* Billboards on both sides */}
      {certifications.map((cert, i) => (
        <Billboard
          key={cert.id}
          cert={cert}
          position={[(i - (certifications.length - 1) / 2) * 12, 5.2, i % 2 === 0 ? -5 : 5]}
          index={i}
        />
      ))}
      <pointLight position={[0, 8, 0]} color={isLight ? "#38bdf8" : "#0044aa"} intensity={isLight ? 1.5 : 0.8} distance={35} />
    </group>
  )
}
