import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'

const BUILDING_COUNT = 150
const CITY_RADIUS = 100
const EXCLUSION_RADIUS = 15 // Keep center clear for AI Core

const BACKGROUND_BUILDINGS = (() => {
  const arr = []
  for (let i = 0; i < BUILDING_COUNT; i++) {
    let x, z
    do {
      x = (Math.random() - 0.5) * CITY_RADIUS * 2
      z = (Math.random() - 0.5) * CITY_RADIUS * 2
    } while (Math.sqrt(x * x + z * z) < EXCLUSION_RADIUS)
    
    const height = 2 + Math.random() * 18
    const width = 1.5 + Math.random() * 3
    const depth = 1.5 + Math.random() * 3
    arr.push({ x, z, height, width, depth })
  }
  return arr
})()

export default function BuildingCluster() {
  const meshRef = useRef()
  const brightness = useCityStore(s => s.cityBrightness)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  useEffect(() => {
    if (!meshRef.current) return
    BACKGROUND_BUILDINGS.forEach((b, i) => {
      dummy.position.set(b.x, b.height / 2, b.z)
      dummy.scale.set(b.width, b.height, b.depth)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy])
  
  const materialRef = useRef()
  
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = isLight ? (0.2 + brightness * 0.15) : (brightness * 0.15)
    }
  })
  
  return (
    <instancedMesh ref={meshRef} args={[null, null, BUILDING_COUNT]} frustumCulled>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        ref={materialRef}
        color={isLight ? "#cbd5e1" : "#12121a"}
        emissive={isLight ? "#94a3b8" : "#1a1a3a"}
        emissiveIntensity={0}
        roughness={0.8}
        metalness={0.2}
      />
    </instancedMesh>
  )
}
