import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { CONSTELLATION_NODES, CONSTELLATION_EDGES, CATEGORY_COLORS } from '../../utils/constellationGraph'
import useCityStore from '../../hooks/useCityStore'

const SKILL_HIGHLIGHTS = {
  'Python': [
    'Core language for building machine learning models and data processing.',
    'Developed high-performance backend pipelines with FastAPI and Flask.',
    'Created custom scrapers, automation tools, and mathematical analysis scripts.'
  ],
  'SQL': [
    'Designed schemas, primary keys, and indexes for structured databases.',
    'Optimized complex query execution paths and relational database joins.',
    'Integrated ORMs (Sequelize, Prisma) to manage secure transactions.'
  ],
  'JavaScript': [
    'Built responsive browser interfaces with interactive dynamic components.',
    'Managed asynchronous client event cycles and DOM modifications.',
    'Leveraged modern ES6 syntax, REST client fetching, and WebSocket integrations.'
  ],
  'React': [
    'Constructed highly performant component trees with virtual DOM optimizations.',
    'Created custom React hooks, Context structures, and Zustand global stores.',
    'Styled smooth layouts, visual micro-interactions, and adaptive grids.'
  ],
  'Node.js': [
    'Constructed asynchronous backend API routing systems using Express.',
    'Managed npm ecosystems, custom builds, and server runtime environments.',
    'Implemented secure auth controllers and API gateway validations.'
  ],
  'XGBoost': [
    'Trained gradient-boosted decision trees for predictive analytics.',
    'Achieved 98.05% prediction accuracy on predictive maintenance systems.',
    'Used SHAP models to explain feature importance and dependencies.'
  ],
  'scikit-learn': [
    'Preprocessed raw training data, normalized inputs, and balanced samples.',
    'Trained statistical classifiers, estimators, and regressors.',
    'Resolved training bias via SMOTE and cross-validation folds.'
  ],
  'Git': [
    'Maintained source code versioning trees, branch structures, and commit histories.',
    'Managed Git flow operations, interactive rebases, and merge checks.',
    'Integrated webhook triggers for automatic build pipeline runs.'
  ]
}

function Star({ node, onHover }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const color = CATEGORY_COLORS[node.category] || '#ffffff'
  const visitDistrict = useCityStore(s => s.visitDistrict)
  const theme = useCityStore(s => s.theme)
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const isLight = theme === 'light'

  const isSelected = selectedBuilding && selectedBuilding.id === `skill-${node.id}`

  useFrame((state) => {
    if (ref.current) {
      // Gentle pulse
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + node.x) * 0.15
      ref.current.scale.setScalar(hovered || isSelected ? 1.8 : pulse)
    }
  })

  return (
    <group position={[node.x, node.y, node.z]}>
      <mesh
        ref={ref}
        onPointerOver={() => { setHovered(true); onHover(node); visitDistrict('skills') }}
        onPointerOut={() => { setHovered(false); onHover(null) }}
      >
        <sphereGeometry args={[0.3, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || isSelected ? 3 : 1.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight color={color} intensity={hovered || isSelected ? 1.8 : 0.3} distance={hovered || isSelected ? 8 : 4} />
      
      {/* Always show name near star */}
      <Html position={[0, 0.6, 0]} center distanceFactor={25}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: hovered || isSelected ? color : (isLight ? 'rgba(10, 15, 29, 0.55)' : 'rgba(255,255,255,0.35)'),
          whiteSpace: 'nowrap',
          userSelect: 'none',
          transition: 'all 0.3s',
          fontWeight: isSelected ? 700 : 'normal',
          textShadow: hovered || isSelected ? (isLight ? 'none' : `0 0 8px ${color}`) : 'none',
        }}>
          {node.id}
        </div>
      </Html>

    </group>
  )
}

function ConstellationEdges() {
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  const lineGeometry = useMemo(() => {
    const positions = []
    CONSTELLATION_EDGES.forEach(([fromId, toId]) => {
      const from = CONSTELLATION_NODES.find(n => n.id === fromId)
      const to = CONSTELLATION_NODES.find(n => n.id === toId)
      if (from && to) {
        positions.push(from.x, from.y, from.z)
        positions.push(to.x, to.y, to.z)
      }
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geo
  }, [])

  return (
    <lineSegments geometry={lineGeometry}>
      <lineBasicMaterial color={isLight ? "#94a3b8" : "#334466"} transparent opacity={isLight ? 0.45 : 0.25} />
    </lineSegments>
  )
}

export default function SkillConstellation() {
  const [hoveredSkill, setHoveredSkill] = useState(null)
  const groupRef = useRef()
  
  const selectedBuilding = useCityStore(s => s.selectedBuilding)
  const deselectBuilding = useCityStore(s => s.deselectBuilding)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  useFrame((state) => {
    if (groupRef.current) {
      const selected = useCityStore.getState().selectedBuilding
      const isSkillSelected = selected && selected.id.startsWith('skill-')
      
      if (isSkillSelected) {
        // Smoothly interpolate rotation to 0 so focused node aligns with camera path targets
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.08)
      } else {
        // Continuous organic slow orbit
        groupRef.current.rotation.y += 0.003
      }
    }
  })

  return (
    <group position={[0, 45, 0]}>
      <group ref={groupRef}>
        {/* Stars */}
        {CONSTELLATION_NODES.map(node => (
          <Star key={node.id} node={node} onHover={setHoveredSkill} />
        ))}
        {/* Edges */}
        <ConstellationEdges />
      </group>

      {/* Hovered skill detail */}
      {hoveredSkill && (
        <Html position={[0, -8, 0]} center distanceFactor={30}>
          <div style={{
            fontFamily: 'var(--font-body)',
            textAlign: 'center',
            userSelect: 'none',
          }}>
            <div style={{ fontSize: '1.25rem', color: CATEGORY_COLORS[hoveredSkill.category], fontWeight: 700 }}>
              {hoveredSkill.id}
            </div>
            <div style={{ fontSize: '0.95rem', color: isLight ? 'rgba(10,15,29,0.6)' : 'rgba(255,255,255,0.5)', marginTop: 4 }}>
              {hoveredSkill.category} • {hoveredSkill.level}%
            </div>
            {/* Proficiency bar */}
            <div style={{ width: 120, height: 6, background: isLight ? 'rgba(10,15,29,0.1)' : 'rgba(255,255,255,0.1)', borderRadius: 3, marginTop: 6, marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ width: `${hoveredSkill.level}%`, height: '100%', background: CATEGORY_COLORS[hoveredSkill.category], borderRadius: 3, transition: 'width 0.3s' }} />
            </div>
          </div>
        </Html>
      )}
    </group>
  )
}
