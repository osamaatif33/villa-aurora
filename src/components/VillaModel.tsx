import { VillaShell } from './VillaShell'
import { VillaProps } from './VillaProps'
import { useAssetReady } from '../lib/useAssetReady'

interface VillaModelProps {
  scrollProgress: { current: number }
}

export function VillaModel({ scrollProgress }: VillaModelProps) {
  const ready = useAssetReady()
  return (
    <group>
      <VillaShell scrollProgress={scrollProgress} />
      {ready && <VillaProps />}
    </group>
  )
}
