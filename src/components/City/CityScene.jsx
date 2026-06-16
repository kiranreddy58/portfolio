import useCityStore from '../hooks/useCityStore'

// City foundation
import CityBase from './City/CityBase'
import DataHighway from './City/DataHighway'
import Skybox from './City/Skybox'

// Buildings
import BuildingCluster from './Buildings/BuildingCluster'

// Core
import AICoreTower from './Core/AICoreTower'

// Districts
import AIResearchZone from './Districts/AIResearchZone'
import SoftwareDevZone from './Districts/SoftwareDevZone'
import ExperienceDistrict from './Districts/ExperienceDistrict'
import AchievementStadium from './Districts/AchievementStadium'
import CertificationHighway from './Districts/CertificationHighway'
import EducationSector from './Districts/EducationSector'
import SkillConstellation from './Sky/SkillConstellation'
import TimelineSubway from './Underground/TimelineSubway'

// Effects
import PostProcessingEffects from './Effects/PostProcessing'
import AIDrone from './Drone/AIDrone'

// Camera
import DroneControls from './Camera/DroneControls'
import CameraManager from './Camera/CameraManager'

export default function CityScene() {
  const brightness = useCityStore(s => s.cityBrightness)
  const theme = useCityStore(s => s.theme)
  const isLight = theme === 'light'

  // Lighting calculations
  const ambientIntensity = isLight ? (0.65 + brightness * 0.25) : (0.08 + brightness * 0.15)
  const ambientColor = isLight ? '#e0f2fe' : '#aabbff'
  
  const directionalIntensity = isLight ? (0.95 + brightness * 0.2) : (0.1 + brightness * 0.15)
  const directionalColor = isLight ? '#ffffff' : '#4466aa'

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={ambientIntensity} color={ambientColor} />
      <directionalLight
        position={[30, 50, 20]}
        intensity={directionalIntensity}
        color={directionalColor}
      />

      {/* Environment */}
      <Skybox />
      <CityBase />
      <DataHighway />

      {/* Background buildings */}
      <BuildingCluster />

      {/* AI Core Tower - City Center */}
      <AICoreTower />

      {/* Districts */}
      <AIResearchZone />
      <SoftwareDevZone />
      <ExperienceDistrict />
      <AchievementStadium />
      <CertificationHighway />
      <EducationSector />
      <TimelineSubway />

      {/* Sky constellation */}
      <SkillConstellation />

      {/* Effects */}
      <PostProcessingEffects />

      {/* Camera */}
      <CameraManager />
    </>
  )
}
