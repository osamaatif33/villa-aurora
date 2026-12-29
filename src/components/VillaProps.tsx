import { useMemo } from 'react'
import * as THREE from 'three'
import { instantiateProp } from '../lib/assets'
import { props as propDefs } from '../data/villa'

export function VillaProps() {
  const instances = useMemo(
    () => propDefs.map((def) => ({ def, object: instantiateProp(def.slug) })),
    [],
  )

  return (
    <group>
      {instances.map(({ def, object }, i) => {
        if (!object) return null
        return (
          <primitive
            key={`${def.slug}-${i}`}
            object={object}
            position={def.position}
            rotation={[0, THREE.MathUtils.degToRad(def.rotate ?? 0), 0]}
            scale={def.scale ?? 1}
          />
        )
      })}
    </group>
  )
}
