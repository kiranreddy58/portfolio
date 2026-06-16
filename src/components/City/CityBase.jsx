import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import useCityStore from '../../hooks/useCityStore'

function GridFloor() {
  const gridRef = useRef()
  const theme = useCityStore(s => s.theme)
  
  const gridTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    
    const isLight = theme === 'light'
    
    // Background
    ctx.fillStyle = isLight ? '#ecf1f9' : '#0d0d15'
    ctx.fillRect(0, 0, 512, 512)
    
    // Grid lines
    ctx.strokeStyle = isLight ? 'rgba(0, 102, 170, 0.08)' : 'rgba(0, 255, 255, 0.06)'
    ctx.lineWidth = 1
    
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 512)
      ctx.stroke()
      
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(512, i)
      ctx.stroke()
    }
    
    // Subtle center cross
    ctx.strokeStyle = isLight ? 'rgba(0, 102, 170, 0.16)' : 'rgba(0, 255, 255, 0.12)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(256, 0)
    ctx.lineTo(256, 512)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, 256)
    ctx.lineTo(512, 256)
    ctx.stroke()
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(20, 20)
    return texture
  }, [theme])
  
  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[300, 300]} />
      <meshStandardMaterial
        map={gridTexture}
        transparent
        opacity={0.9}
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  )
}

export default function CityBase() {
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'
  
  return (
    <group>
      {/* Main ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial color={isLight ? '#e5eaf2' : '#0a0a12'} roughness={1} />
      </mesh>
      
      {/* Grid overlay */}
      <GridFloor />
      
      {/* Subtle ambient fog - not too heavy */}
      <fog attach="fog" args={[isLight ? '#eef4fc' : '#0a0a15', 60, 180]} />
    </group>
  )
}
