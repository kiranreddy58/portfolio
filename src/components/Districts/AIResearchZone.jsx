import { useState } from 'react'
import { Html } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'
import projectsData from '../../data/projects.json'
import FactoryMachine from '../Simulations/FactoryMachine'
import FloatingBooks from '../Simulations/FloatingBooks'
import AudioWaveBuilding from '../Simulations/AudioWaveBuilding'
import SafetyMap from '../Simulations/SafetyMap'
import '../../styles/hologram.css'

const DISTRICT_POS = [40, 0, -30]

function ProjectBuilding({ project, position, children }) {
  const [hovered, setHovered] = useState(false)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  const isSelected = selectedBuilding && selectedBuilding.id === project.id

  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('ai-research')
    if (isSelected) {
      deselectBuilding()
    } else {
      selectBuilding({
        id: project.id,
        position: [DISTRICT_POS[0] + position[0], DISTRICT_POS[1] + position[1], DISTRICT_POS[2] + position[2]],
        cameraOffset: [8, 4, 11]
      })
    }
  }

  return (
    <group position={position}>
      {/* Building shell */}
      <mesh
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[6, 8, 6]} />
        <meshStandardMaterial
          color={isLight ? (hovered ? '#e2e8f0' : '#cbd5e1') : (hovered ? '#1a1a3a' : '#12121f')}
          emissive={isLight ? '#38bdf8' : '#0044aa'}
          emissiveIntensity={hovered ? (isLight ? 1.0 : 0.6) : (isLight ? 0.4 : 0.15)}
          transparent
          opacity={isLight ? 0.55 : 0.35}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      {/* Simulation inside */}
      {children}
      {/* Building label */}
      <Html position={[0, 5, 0]} center distanceFactor={20}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          color: isLight ? 'rgba(0,102,170,0.85)' : 'rgba(0,255,255,0.6)',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}>
          {project.name}
        </div>
      </Html>
    </group>
  )
}

export default function AIResearchZone() {
  const projects = projectsData.filter(p => p.category === 'ai')
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  return (
    <group position={DISTRICT_POS}>
      {/* District ground marker */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[12, 16, 6]} />
        <meshStandardMaterial
          color={isLight ? "#bfdbfe" : "#0a1628"}
          emissive={isLight ? "#38bdf8" : "#0044aa"}
          emissiveIntensity={isLight ? 0.3 : 0.15}
          transparent
          opacity={0.4}
          side={2}
        />
      </mesh>
      {/* District label */}
      <Html position={[0, 12, 0]} center distanceFactor={30}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: isLight ? 'rgba(0, 102, 170, 0.7)' : 'rgba(0,255,255,0.4)',
          letterSpacing: '0.2em',
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}>
          AI RESEARCH ZONE
        </div>
      </Html>
      {/* Project buildings with simulations */}
      <ProjectBuilding project={projects[0]} position={[-7, 4, -7]}>
        <FactoryMachine position={[0, -3.5, 0]} />
      </ProjectBuilding>
      <ProjectBuilding project={projects[1]} position={[7, 4, -7]}>
        <FloatingBooks position={[0, -2, 0]} />
      </ProjectBuilding>
      <ProjectBuilding project={projects[2]} position={[-7, 4, 7]}>
        <AudioWaveBuilding position={[0, -3.5, 0]} />
      </ProjectBuilding>
      {projects[3] && (
        <ProjectBuilding project={projects[3]} position={[7, 4, 7]}>
          <SafetyMap position={[0, -3.5, 0]} />
        </ProjectBuilding>
      )}
      {/* District lighting */}
      <pointLight position={[0, 10, 0]} color={isLight ? "#0284c7" : "#0066ff"} intensity={isLight ? 1.5 : 1} distance={25} />
    </group>
  )
}
