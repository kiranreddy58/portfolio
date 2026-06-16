import { useState, useRef } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import useCityStore from '../../hooks/useCityStore'
import projectsData from '../../data/projects.json'
import '../../styles/hologram.css'

const DISTRICT_POS = [-40, 0, -30]

function SoftwareBuilding({ data, position, height = 10 }) {
  const [hovered, setHovered] = useState(false)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  const windowRef = useRef()

  const isSelected = selectedBuilding && selectedBuilding.id === data.id

  useFrame((state) => {
    if (windowRef.current) {
      windowRef.current.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.15
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('software-dev')
    if (isSelected) {
      deselectBuilding()
    } else {
      selectBuilding({
        id: data.id,
        position: [DISTRICT_POS[0] + position[0], DISTRICT_POS[1] + position[1], DISTRICT_POS[2] + position[2]],
        cameraOffset: [8, 4, 11]
      })
    }
  }

  return (
    <group position={position}>
      {/* Building */}
      <mesh
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[5, height, 5]} />
        <meshStandardMaterial
          color={isLight ? (hovered ? '#e2e8f0' : '#cbd5e1') : (hovered ? '#1a1a3a' : '#14142a')}
          emissive={isLight ? '#7e22ce' : '#a855f7'}
          emissiveIntensity={hovered ? (isLight ? 1.0 : 0.5) : (isLight ? 0.4 : 0.1)}
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>
      {/* Window strips */}
      {Array.from({ length: Math.floor(height / 2) }, (_, i) => (
        <mesh key={i} ref={i === 0 ? windowRef : undefined} position={[0, -height/2 + 1.5 + i * 2, 2.51]}>
          <planeGeometry args={[4, 0.4]} />
          <meshStandardMaterial
            color={isLight ? "#e0e7ff" : "#3a1a5a"}
            emissive={isLight ? "#7e22ce" : "#a855f7"}
            emissiveIntensity={isLight ? 0.5 : 0.3}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
      {/* Project name hologram */}
      <Html position={[0, height/2 + 1, 0]} center distanceFactor={20}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          color: isLight ? 'rgba(126,34,206,0.85)' : 'rgba(168,85,247,0.8)',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}>
          {data.name}
        </div>
      </Html>
    </group>
  )
}

export default function SoftwareDevZone() {
  const webProjects = projectsData.filter(p => p.category === 'web')
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  return (
    <group position={DISTRICT_POS}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10, 14, 6]} />
        <meshStandardMaterial
          color={isLight ? "#f3e8ff" : "#0a0a28"}
          emissive={isLight ? "#a855f7" : "#4400aa"}
          emissiveIntensity={isLight ? 0.3 : 0.12}
          transparent
          opacity={0.4}
          side={2}
        />
      </mesh>
      <Html position={[0, 14, 0]} center distanceFactor={30}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: isLight ? 'rgba(126, 34, 206, 0.7)' : 'rgba(168,85,247,0.4)',
          letterSpacing: '0.2em',
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}>
          SOFTWARE DEV ZONE
        </div>
      </Html>
      {webProjects.map((proj, i) => (
        <SoftwareBuilding
          key={proj.id}
          data={proj}
          position={[i * 10 - 10, (8 + i * 3) / 2, 0]}
          height={8 + i * 3}
        />
      ))}
      <pointLight position={[0, 10, 0]} color={isLight ? "#a855f7" : "#6600cc"} intensity={isLight ? 1.5 : 1} distance={25} />
    </group>
  )
}
