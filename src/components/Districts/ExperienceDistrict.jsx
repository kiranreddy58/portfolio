import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'
import experienceData from '../../data/experience.json'
import '../../styles/hologram.css'

const DISTRICT_POS = [-40, 0, 30]

function CorporateTower({ data, position, height = 14 }) {
  const [hovered, setHovered] = useState(false)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  const windowsRef = useRef()

  const isSelected = selectedBuilding && selectedBuilding.id === data.id

  useFrame((state) => {
    if (windowsRef.current) {
      // Random window flicker
      windowsRef.current.material.emissiveIntensity =
        0.2 + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.15 +
        Math.sin(state.clock.elapsedTime * 7) * 0.05
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('experience')
    if (isSelected) {
      deselectBuilding()
    } else {
      selectBuilding({
        id: data.id,
        position: [DISTRICT_POS[0] + position[0], DISTRICT_POS[1] + position[1] + height / 2 + 2, DISTRICT_POS[2] + position[2]],
        cameraOffset: [10, 2, 14]
      })
    }
  }

  return (
    <group position={position}>
      {/* Tower base */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[6, 2, 6]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#151530"}
          emissive={isLight ? "#38bdf8" : "#002244"}
          emissiveIntensity={isLight ? 0.3 : 0.1}
        />
      </mesh>
      {/* Main tower */}
      <mesh
        position={[0, height / 2 + 2, 0]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[4, height, 4]} />
        <meshStandardMaterial
          color={isLight ? (hovered ? '#cbd5e1' : '#e2e8f0') : (hovered ? '#1e1e40' : '#151530')}
          emissive={isLight ? '#0ea5e9' : '#0055aa'}
          emissiveIntensity={hovered ? (isLight ? 0.8 : 0.4) : (isLight ? 0.3 : 0.1)}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      {/* Animated windows */}
      <mesh ref={windowsRef} position={[0, height / 2 + 2, 2.01]}>
        <planeGeometry args={[3.5, height - 1]} />
        <meshStandardMaterial
          color={isLight ? "#dbeafe" : "#1a2a4a"}
          emissive={isLight ? "#0284c7" : "#0088cc"}
          emissiveIntensity={isLight ? 0.5 : 0.2}
          transparent
          opacity={0.5}
        />
      </mesh>
      {/* Company logo hologram */}
      <Html position={[0, height + 3, 0]} center distanceFactor={25}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.85rem',
          color: isLight ? 'rgba(0,102,170,0.85)' : 'rgba(0,255,255,0.6)',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          textShadow: isLight ? 'none' : '0 0 10px rgba(0,255,255,0.4)',
        }}>
          {data.company}
        </div>
      </Html>
    </group>
  )
}

export default function ExperienceDistrict() {
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  return (
    <group position={DISTRICT_POS}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10, 14, 6]} />
        <meshStandardMaterial
          color={isLight ? "#bfdbfe" : "#0a1628"}
          emissive={isLight ? "#0ea5e9" : "#003366"}
          emissiveIntensity={isLight ? 0.3 : 0.1}
          transparent
          opacity={0.35}
          side={2}
        />
      </mesh>
      <Html position={[0, 18, 0]} center distanceFactor={30}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: isLight ? 'rgba(0, 102, 170, 0.7)' : 'rgba(0,255,255,0.35)',
          letterSpacing: '0.2em',
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}>
          EXPERIENCE DISTRICT
        </div>
      </Html>
      {experienceData.map((exp, i) => (
        <CorporateTower
          key={exp.id}
          data={exp}
          position={[i * 12 - 6, 0, 0]}
          height={12 + i * 4}
        />
      ))}
      <pointLight position={[0, 10, 0]} color={isLight ? "#0ea5e9" : "#0066aa"} intensity={isLight ? 1.5 : 1} distance={25} />
    </group>
  )
}
