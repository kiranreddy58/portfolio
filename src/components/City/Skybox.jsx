import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'

const STAR_COUNT = 800
const [STAR_POSITIONS, STAR_SIZES] = (() => {
  const pos = new Float32Array(STAR_COUNT * 3)
  const sz = new Float32Array(STAR_COUNT)
  
  for (let i = 0; i < STAR_COUNT; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.random() * Math.PI * 0.4 // upper hemisphere only
    const r = 120 + Math.random() * 30
    
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    pos[i * 3 + 1] = r * Math.cos(phi) + 20
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    
    sz[i] = 0.5 + Math.random() * 1.5
  }
  return [pos, sz]
})()

export default function Skybox() {
  const starsRef = useRef()
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  
  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.005
    }
  })
  
  return (
    <group>
      {/* Sky dome color */}
      <mesh>
        <sphereGeometry args={[150, 32, 32]} />
        <meshBasicMaterial color={isLight ? '#eef4fc' : '#050510'} side={THREE.BackSide} />
      </mesh>
      
      {/* Stars */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={STAR_POSITIONS}
            count={STAR_POSITIONS.length / 3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            array={STAR_SIZES}
            count={STAR_SIZES.length}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.4}
          color={isLight ? '#cbd5e1' : '#ffffff'}
          transparent
          opacity={isLight ? 0.0 : 0.6}
          sizeAttenuation
        />
      </points>
    </group>
  )
}
