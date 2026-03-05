import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { useSceneStore } from '@/stores/sceneStore'
import { MainObject } from './MainObject'
import { BackgroundObject } from './BackgroundObject'
import { CameraModel } from './CameraModel'
import { useThree } from '@react-three/fiber'

export function Scene3D() {
  const { animation } = useSceneStore()
  const mainObjectRef = useRef<Mesh>(null)
  const { camera } = useThree()
  const { cameraPosition, cameraRotation, cameraViewMode } = useSceneStore()

  useFrame((state, delta) => {
    if (animation.isPlaying && mainObjectRef.current) {
      mainObjectRef.current.rotation.y += delta * animation.speed
    }
  })

  useFrame(() => {
    if (cameraViewMode === 'camera' && camera) {
      camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z)
      camera.rotation.set(cameraRotation.x, cameraRotation.y, cameraRotation.z)
    }
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      <MainObject ref={mainObjectRef} />
      <BackgroundObject />
      <CameraModel />
    </>
  )
}