import { useState } from 'react'
import { Html } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'
import educationData from '../../data/education.json'
import '../../styles/hologram.css'

const DISTRICT_POS = [-30, 0, 0]

function EducationBuilding({ data, position, scale = 1 }) {
  const [hovered, setHovered] = useState(false)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)

  const isSelected = selectedBuilding && selectedBuilding.id === data.id

  const height = 6 * scale
  const width = 5 * scale

  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('education')
    if (isSelected) {
      deselectBuilding()
    } else {
      selectBuilding({
        id: data.id,
        position: [DISTRICT_POS[0] + position[0], DISTRICT_POS[1] + position[1] + height / 2, DISTRICT_POS[2] + position[2]],
        cameraOffset: [8, 3, 10]
      })
    }
  }

  return (
    <group position={position}>
      {/* Building */}
      <mesh
        position={[0, height / 2, 0]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[width, height, width * 0.8]} />
        <meshStandardMaterial
          color={hovered ? '#1a2a3a' : '#141428'}
          emissive="#006644"
          emissiveIntensity={hovered ? 0.4 : 0.1}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>
      {/* Roof accent */}
      <mesh position={[0, height + 0.5, 0]}>
        <boxGeometry args={[width + 0.5, 0.3, width * 0.8 + 0.5]} />
        <meshStandardMaterial color="#1a3a2a" emissive="#00aa66" emissiveIntensity={0.4} />
      </mesh>
      {/* Windows */}
      {Array.from({ length: Math.floor(height / 2) }, (_, i) => (
        <mesh key={i} position={[0, 1.5 + i * 2, width * 0.4 + 0.01]}>
          <planeGeometry args={[width * 0.7, 0.5]} />
          <meshStandardMaterial color="#1a3a4a" emissive="#00aaaa" emissiveIntensity={0.3} transparent opacity={0.5} />
        </mesh>
      ))}
      {/* Label */}
      <Html position={[0, height + 2, 0]} center distanceFactor={20}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'rgba(0,255,170,0.6)', textAlign: 'center', maxWidth: 180, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', userSelect: 'none' }}>
          {data.institution.split('(')[0].trim()}
        </div>
      </Html>
    </group>
  )
}

export default function EducationSector() {
  return (
    <group position={DISTRICT_POS}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8, 12, 6]} />
        <meshStandardMaterial color="#0a1a15" emissive="#006644" emissiveIntensity={0.1} transparent opacity={0.35} side={2} />
      </mesh>
      <Html position={[0, 14, 0]} center distanceFactor={30}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'rgba(0,255,170,0.35)', letterSpacing: '0.2em', whiteSpace: 'nowrap', userSelect: 'none' }}>
          EDUCATION SECTOR
        </div>
      </Html>
      {educationData.map((edu, i) => (
        <EducationBuilding
          key={edu.id}
          data={edu}
          position={[i * 10 - 5, 0, 0]}
          scale={0.8 + i * 0.4}
        />
      ))}
      <pointLight position={[0, 8, 0]} color="#00aa66" intensity={0.8} distance={20} />
    </group>
  )
}
