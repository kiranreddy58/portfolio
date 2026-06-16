import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import useCityStore from '../../hooks/useCityStore'

export default function PostProcessingEffects() {
  const brightness = useCityStore(s => s.cityBrightness)
  
  return (
    <EffectComposer>
      <Bloom
        intensity={0.4 + brightness * 0.6}
        luminanceThreshold={0.3}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette
        eskil={false}
        offset={0.1}
        darkness={0.8}
      />
    </EffectComposer>
  )
}
