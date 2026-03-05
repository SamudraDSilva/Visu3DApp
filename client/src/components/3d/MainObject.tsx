import { forwardRef, useMemo } from 'react'
import { Mesh } from 'three'
import { useSceneStore } from '@/stores/sceneStore'

export const MainObject = forwardRef<Mesh>((props, ref) => {
  const { mainObject } = useSceneStore()

  const scale = useMemo(() => [
    mainObject.scale.x * (mainObject.mirror.x ? -1 : 1),
    mainObject.scale.y * (mainObject.mirror.y ? -1 : 1),
    mainObject.scale.z * (mainObject.mirror.z ? -1 : 1)
  ] as [number, number, number], [mainObject.scale, mainObject.mirror])

  const renderGeometry = () => {
    switch (mainObject.type) {
      case 'sphere':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      case 'cylinder':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <cylinderGeometry args={[1, 1, 2, 32]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      case 'cone':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <coneGeometry args={[1, 2, 32]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      case 'torus':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <torusGeometry args={[1, 0.4, 16, 100]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      case 'octahedron':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <octahedronGeometry args={[1]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      case 'tetrahedron':
        return (
          <mesh ref={ref} castShadow receiveShadow>
            <tetrahedronGeometry args={[1]} />
            <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
          </mesh>
        )
      default: // cube
        return (
          <group ref={ref}>
            {/* Front face */}
            <mesh position={[0, 0, 1]} castShadow receiveShadow>
              <planeGeometry args={[3, 1.5]} />
              <meshStandardMaterial color={mainObject.colors.front} metalness={0.3} roughness={0.4} />
            </mesh>

            {/* Back face */}
            <mesh position={[0, 0, -1]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
              <planeGeometry args={[3, 1.5]} />
              <meshStandardMaterial color={mainObject.colors.back} metalness={0.3} roughness={0.4} />
            </mesh>

            {/* Left face */}
            <mesh position={[-1.5, 0, 0]} rotation={[0, -Math.PI/2, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 1.5]} />
              <meshStandardMaterial color={mainObject.colors.left} metalness={0.3} roughness={0.4} />
            </mesh>

            {/* Right face */}
            <mesh position={[1.5, 0, 0]} rotation={[0, Math.PI/2, 0]} castShadow receiveShadow>
              <planeGeometry args={[2, 1.5]} />
              <meshStandardMaterial color={mainObject.colors.right} metalness={0.3} roughness={0.4} />
            </mesh>

            {/* Top face */}
            <mesh position={[0, 0.75, 0]} rotation={[-Math.PI/2, 0, 0]} castShadow receiveShadow>
              <planeGeometry args={[3, 2]} />
              <meshStandardMaterial color={mainObject.colors.top} metalness={0.3} roughness={0.4} />
            </mesh>

            {/* Bottom face */}
            <mesh position={[0, -0.75, 0]} rotation={[Math.PI/2, 0, 0]} castShadow receiveShadow>
              <planeGeometry args={[3, 2]} />
              <meshStandardMaterial color={mainObject.colors.bottom} metalness={0.3} roughness={0.4} />
            </mesh>
          </group>
        )
    }
  }

  return (
    <group
      position={[mainObject.position.x, mainObject.position.y, mainObject.position.z]}
      rotation={[mainObject.rotation.x, mainObject.rotation.y, mainObject.rotation.z]}
      scale={scale}
    >
      {renderGeometry()}
    </group>
  )
})

MainObject.displayName = 'MainObject'