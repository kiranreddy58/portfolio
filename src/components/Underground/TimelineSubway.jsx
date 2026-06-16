import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { SUBWAY_STATIONS } from '../../utils/cityLayout'
import useCityStore from '../../hooks/useCityStore'

function SubwayStation({ station }) {
  const [hovered, setHovered] = useState(false)
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  
  const isSelected = selectedBuilding && selectedBuilding.id === 'subway'
  const active = hovered || isSelected

  return (
    <group position={station.position}>
      {/* Platform */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[5, 0.4, 5]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#0d0d15"}
          emissive={isLight ? "#38bdf8" : "#004488"}
          emissiveIntensity={active ? (isLight ? 0.8 : 0.6) : (isLight ? 0.4 : 0.2)}
        />
      </mesh>
      
      {/* Holographic Year Marker */}
      <mesh
        onPointerOver={() => { setHovered(true); visitDistrict('subway') }}
        onPointerOut={() => setHovered(false)}
        position={[0, 1.5, 0]}
      >
        <boxGeometry args={[2, 1, 0.1]} />
        <meshStandardMaterial
          color={isLight ? "#0284c7" : "#00ffff"}
          emissive={isLight ? "#0284c7" : "#00ffff"}
          emissiveIntensity={active ? 2.5 : 0.6}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Year Label */}
      <Html position={[0, 2.4, 0]} center distanceFactor={15}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          color: active ? (isLight ? '#0ea5e9' : '#00ffff') : (isLight ? 'rgba(0, 102, 170, 0.6)' : 'rgba(0, 255, 255, 0.6)'),
          fontWeight: 700,
          textShadow: active ? (isLight ? 'none' : '0 0 10px #00ffff') : 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap'
        }}>
          {station.year}
        </div>
      </Html>

      {/* Station Details HUD */}
      <Html position={[0, 4.2, 0]} center distanceFactor={12}>
        <div style={{
          background: 'var(--hologram-bg)',
          border: '1px solid var(--hologram-border)',
          borderRadius: '4px',
          padding: '10px 16px',
          width: '240px',
          fontFamily: 'var(--font-body)',
          pointerEvents: 'none',
          opacity: active ? 1 : 0.2,
          transform: active ? 'scale(1.08)' : 'scale(0.95)',
          transition: 'all 0.3s ease-in-out',
          boxShadow: active ? '0 0 15px var(--hologram-border)' : 'none'
        }}>
          <div style={{ fontSize: '1.05rem', color: isLight ? '#0066aa' : '#00ffff', fontWeight: 700 }}>{station.label}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.4 }}>{station.description}</div>
        </div>
      </Html>
    </group>
  )
}

function SubwayTrain() {
  const trainRef = useRef()
  const theme = useCityStore(s => s.theme)
  
  useFrame((state) => {
    if (trainRef.current) {
      // Loop train back and forth between x = -28 and x = 28
      const time = state.clock.elapsedTime * 0.22
      const x = Math.sin(time * Math.PI) * 28
      trainRef.current.position.x = x
    }
  })

  return (
    <group ref={trainRef} position={[0, -4.3, 20]}>
      {/* Train Body */}
      <mesh>
        <boxGeometry args={[9, 1.8, 2.4]} />
        <meshStandardMaterial
          color={theme === 'dark' ? '#0066cc' : '#0088ff'}
          emissive="#0088ff"
          emissiveIntensity={1.8}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      {/* Front glowing headlights */}
      <mesh position={[4.51, 0, 0]}>
        <boxGeometry args={[0.02, 0.6, 1.8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-4.51, 0, 0]}>
        <boxGeometry args={[0.02, 0.6, 1.8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <pointLight position={[5, 0, 0]} color="#ffffff" intensity={2} distance={15} />
      <pointLight position={[-5, 0, 0]} color="#ffffff" intensity={2} distance={15} />
    </group>
  )
}

export default function TimelineSubway() {
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  return (
    <group>
      {/* Tunnel Tube (Much wider and more futuristic) */}
      <mesh position={[0, -4.5, 20]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[5, 5, 70, 12, 1, true]} />
        <meshStandardMaterial
          color={isLight ? '#94a3b8' : '#1a2a4e'}
          wireframe
          transparent
          opacity={isLight ? 0.45 : 0.22}
        />
      </mesh>
      
      {/* Rails (Two thick tracks) */}
      <mesh position={[0, -5.2, 18.8]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 70, 4]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#445588"}
          emissive={isLight ? "#0284c7" : "#0033aa"}
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[0, -5.2, 21.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 70, 4]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#445588"}
          emissive={isLight ? "#0284c7" : "#0033aa"}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Subway stations along the line */}
      {SUBWAY_STATIONS.map((station, i) => (
        <SubwayStation key={station.year} station={station} index={i} />
      ))}

      {/* Moving Train */}
      <SubwayTrain />

      {/* Internal tunnel lighting */}
      <pointLight position={[0, -2, 20]} color={isLight ? "#0ea5e9" : "#0088ff"} intensity={isLight ? 2 : 1.5} distance={30} />
    </group>
  )
}
