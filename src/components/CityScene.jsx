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

import useCityStore from '../hooks/useCityStore'

export default function CityScene() {
  const brightness = useCityStore(s => s.cityBrightness)

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.08 + brightness * 0.15} color="#aabbff" />
      <directionalLight
        position={[30, 50, 20]}
        intensity={0.1 + brightness * 0.15}
        color="#4466aa"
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
