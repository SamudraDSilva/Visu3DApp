import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { useSceneStore } from '@/stores/sceneStore'

export function CameraModel() {
  const { cameraPosition, cameraVisible } = useSceneStore()
  const cameraRef = useRef<Mesh>(null)

  if (!cameraVisible) return null

  return (
    <group position={[cameraPosition.x, cameraPosition.y, cameraPosition.z]}>
      {/* Camera body */}
      <mesh ref={cameraRef} castShadow>
        <boxGeometry args={[1, 0.6, 0.8]} />
        <meshStandardMaterial color="#2d3748" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Camera lens */}
      <mesh position={[0, 0, 0.5]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.3, 16]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Camera viewfinder */}
      <mesh position={[0, 0.35, -0.2]} castShadow>
        <boxGeometry args={[0.3, 0.2, 0.2]} />
        <meshStandardMaterial color="#4a5568" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}