import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment } from '@react-three/drei'
import { Suspense } from 'react'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CameraControls } from '@/components/3d/CameraControls'
import { MainObjectControls } from '@/components/3d/MainObjectControls'
import { BackgroundObjectControls } from '@/components/3d/BackgroundObjectControls'
import { PresetControls } from '@/components/3d/PresetControls'
import { QuickViewControls } from '@/components/3d/QuickViewControls'
import { Scene3D } from '@/components/3d/Scene3D'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { useSceneStore } from '@/stores/sceneStore'
import { Camera, Settings, Layers } from 'lucide-react'
import { useRef, useEffect } from 'react'
import { PerspectiveCamera } from '@react-three/drei'

export function Home() {
  const {
    cameraPosition,
    cameraRotation,
    cameraZoom,
    cameraViewMode,
    mainObject,
    backgroundObject,
    resetAll
  } = useSceneStore()
  
  const cameraRef = useRef()

  return (
    <div className="fixed inset-0 pt-16 pb-14 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      <div className="flex h-full gap-6 p-6">
        {/* 3D Viewport */}
        <div className="flex-1 relative">
          <Card className="h-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-white/20 shadow-xl">
            <div className="h-full rounded-lg overflow-hidden relative">
              <Canvas
                camera={{
                  position: cameraViewMode === 'free' ? [cameraPosition.x, cameraPosition.y, cameraPosition.z] : [0, 0, 0],
                  fov: 75,
                  zoom: cameraZoom
                }}
                className="bg-gradient-to-b from-sky-200 to-sky-100 dark:from-slate-800 dark:to-slate-900"
                gl={{ antialias: true, alpha: false }}
                dpr={[1, 2]}
              >
                <Suspense fallback={null}>
                  {cameraViewMode === 'camera' && (
                    <PerspectiveCamera
                      ref={cameraRef}
                      makeDefault
                      position={[cameraPosition.x, cameraPosition.y, cameraPosition.z]}
                      rotation={[cameraRotation.x, cameraRotation.y, cameraRotation.z]}
                      fov={75}
                      zoom={cameraZoom}
                    />
                  )}
                  <Scene3D />
                  {cameraViewMode === 'free' && (
                    <OrbitControls
                      enablePan={true}
                      enableZoom={true}
                      enableRotate={true}
                      dampingFactor={0.05}
                      screenSpacePanning={false}
                    />
                  )}
                  <Environment preset="city" />
                  <Grid
                    args={[20, 20]}
                    position={[0, -2, 0]}
                    cellColor="#6366f1"
                    sectionColor="#4f46e5"
                    fadeDistance={25}
                    fadeStrength={1}
                  />
                </Suspense>
              </Canvas>
              <QuickViewControls />
            </div>
          </Card>
        </div>

        {/* Control Panel with separate scroll */}
        <div className="w-80 h-full">
          <div className="h-full overflow-y-auto space-y-4 pr-2">
            {/* Camera Controls */}
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-white/20 shadow-lg">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Camera className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Camera Controls
                  </h3>
                </div>
                <CameraControls />
              </div>
            </Card>

            <Separator className="bg-white/30" />

            {/* Main Object Controls */}
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-white/20 shadow-lg">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Settings className="h-5 w-5 text-emerald-600" />
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Main Object
                  </h3>
                </div>
                <MainObjectControls />
              </div>
            </Card>

            <Separator className="bg-white/30" />

            {/* Background Object Controls */}
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-white/20 shadow-lg">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="h-5 w-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Background Object
                  </h3>
                </div>
                <BackgroundObjectControls />
              </div>
            </Card>

            <Separator className="bg-white/30" />

            {/* Preset Controls */}
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-white/20 shadow-lg">
              <div className="p-4">
                <PresetControls />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}