import { useMemo } from 'react'
import { useSceneStore } from '@/stores/sceneStore'

export function BackgroundObject() {
  const { backgroundObject } = useSceneStore()

  const scale = useMemo(() => [
    backgroundObject.scale.x * (backgroundObject.mirror.x ? -1 : 1),
    backgroundObject.scale.y * (backgroundObject.mirror.y ? -1 : 1),
    backgroundObject.scale.z * (backgroundObject.mirror.z ? -1 : 1)
  ] as [number, number, number], [backgroundObject.scale, backgroundObject.mirror])

  const renderGeometry = () => {
    switch (backgroundObject.type) {
      case 'sphere':
        return (
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      case 'cylinder':
        return (
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1, 1, 2, 32]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      case 'cone':
        return (
          <mesh castShadow receiveShadow>
            <coneGeometry args={[1, 2, 32]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      case 'torus':
        return (
          <mesh castShadow receiveShadow>
            <torusGeometry args={[1, 0.4, 16, 100]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      case 'octahedron':
        return (
          <mesh castShadow receiveShadow>
            <octahedronGeometry args={[1]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      case 'tetrahedron':
        return (
          <mesh castShadow receiveShadow>
            <tetrahedronGeometry args={[1]} />
            <meshStandardMaterial
              color={backgroundObject.colors.front}
              transparent
              opacity={backgroundObject.opacity}
              metalness={0.1}
              roughness={0.8}
            />
          </mesh>
        )
      default: // cube
        return (
          <group>
            {/* Front face */}
            <mesh position={[0, 0, 1]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.front}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>

            {/* Back face */}
            <mesh position={[0, 0, -1]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.back}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>

            {/* Left face */}
            <mesh position={[-1, 0, 0]} rotation={[0, -Math.PI/2, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.left}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>

            {/* Right face */}
            <mesh position={[1, 0, 0]} rotation={[0, Math.PI/2, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.right}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>

            {/* Top face */}
            <mesh position={[0, 1, 0]} rotation={[-Math.PI/2, 0, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.top}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>

            {/* Bottom face */}
            <mesh position={[0, -1, 0]} rotation={[Math.PI/2, 0, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 2]} />
              <meshStandardMaterial
                color={backgroundObject.colors.bottom}
                transparent
                opacity={backgroundObject.opacity}
                metalness={0.1}
                roughness={0.8}
              />
            </mesh>
          </group>
        )
    }
  }

  return (
    <group
      position={[backgroundObject.position.x, backgroundObject.position.y, backgroundObject.position.z]}
      rotation={[backgroundObject.rotation.x, backgroundObject.rotation.y, backgroundObject.rotation.z]}
      scale={scale}
    >
      {renderGeometry()}
    </group>
  )
}