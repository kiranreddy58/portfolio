import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import useCityStore from '../../hooks/useCityStore'
import contactData from '../../data/contact.json'
import '../../styles/hologram.css'

function EnergyRing({ radius, height, speed, color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * speed
      ref.current.position.y = height + Math.sin(state.clock.elapsedTime * 0.5 + height) * 0.5
    }
  })
  
  return (
    <mesh ref={ref} position={[0, height, 0]}>
      <torusGeometry args={[radius, 0.08, 8, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.7}
      />
    </mesh>
  )
}

export default function AICoreTower() {
  const groupRef = useRef()
  const glowRef = useRef()
  const [hovered, setHovered] = useState(false)
  const brightness = useCityStore(s => s.cityBrightness)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectBuilding = useCityStore(s => s.selectBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const theme = useCityStore(s => s.theme)
  
  const isSelected = selectedBuilding && selectedBuilding.id === 'ai-core'
  const isLight = theme === 'light'
  
  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = 
        0.3 + brightness * 1.5 + Math.sin(state.clock.elapsedTime) * 0.15
    }
  })
  
  const handleClick = (e) => {
    e.stopPropagation()
    visitDistrict('ai-core')
    if (isSelected) {
      deselectBuilding()
    } else {
      selectBuilding({
        id: 'ai-core',
        position: [0, 12, 0],
        cameraOffset: [12, 8, 16]
      })
    }
  }
  
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Base platform */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[8, 10, 1, 8]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#15152a"}
          emissive={isLight ? "#38bdf8" : "#0044aa"}
          emissiveIntensity={isLight ? 0.4 : 0.2}
        />
      </mesh>
      
      {/* Main tower body */}
      <mesh
        ref={glowRef}
        position={[0, 12, 0]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[2.5, 4, 22, 8]} />
        <meshStandardMaterial
          color={isLight ? (hovered ? '#f1f5f9' : '#e2e8f0') : (hovered ? '#1a1a3a' : '#12122a')}
          emissive={isLight ? '#0ea5e9' : '#0066ff'}
          emissiveIntensity={isLight ? 0.5 : 0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      
      {/* Spire */}
      <mesh position={[0, 26, 0]}>
        <coneGeometry args={[1.5, 8, 8]} />
        <meshStandardMaterial
          color={isLight ? "#e2e8f0" : "#1a1a3a"}
          emissive={isLight ? "#0ea5e9" : "#00ccff"}
          emissiveIntensity={isLight ? 0.8 : 0.6}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      
      {/* Energy rings */}
      <EnergyRing radius={5} height={8} speed={0.5} color="#00ccff" />
      <EnergyRing radius={4} height={14} speed={-0.7} color="#0066ff" />
      <EnergyRing radius={3} height={20} speed={0.9} color="#a855f7" />
      
      {/* Top beacon light */}
      <pointLight position={[0, 30, 0]} color="#00ccff" intensity={2 + brightness * 3} distance={40} />
      
      {/* Base lights */}
      <pointLight position={[0, 1, 0]} color="#0044ff" intensity={1} distance={20} />
      
    </group>
  )
}
