import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useSceneStore } from '@/stores/sceneStore'
import { RotateCcw, Move3D, ZoomIn, Camera, Eye } from 'lucide-react'

export function CameraControls() {
  const {
    cameraPosition,
    cameraRotation,
    cameraZoom,
    cameraVisible,
    setCameraPosition,
    setCameraRotation,
    setCameraZoom,
    setCameraVisible,
    resetCamera,
    cameraViewMode,
    setCameraViewMode
  } = useSceneStore()

  return (
    <div className="space-y-4">
      {/* Camera Model Visibility */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="h-4 w-4 text-blue-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Show Camera Model</Label>
        </div>
        <Switch
          checked={cameraVisible}
          onCheckedChange={setCameraVisible}
        />
      </div>

      {/* Camera View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-blue-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Camera View</Label>
        </div>
        <Button
          onClick={() => setCameraViewMode(cameraViewMode === 'free' ? 'camera' : 'free')}
          variant={cameraViewMode === 'camera' ? 'default' : 'outline'}
          size="sm"
          className="h-8 px-3"
        >
          {cameraViewMode === 'camera' ? 'Camera POV' : 'Free View'}
        </Button>
      </div>

      {/* Position Controls with Sliders */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Move3D className="h-4 w-4 text-blue-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Position</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {cameraPosition.x.toFixed(1)}</Label>
            <Slider
              value={[cameraPosition.x]}
              onValueChange={([value]) => setCameraPosition({ x: value })}
              min={-20}
              max={20}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {cameraPosition.y.toFixed(1)}</Label>
            <Slider
              value={[cameraPosition.y]}
              onValueChange={([value]) => setCameraPosition({ y: value })}
              min={-20}
              max={20}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {cameraPosition.z.toFixed(1)}</Label>
            <Slider
              value={[cameraPosition.z]}
              onValueChange={([value]) => setCameraPosition({ z: value })}
              min={-20}
              max={20}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X</Label>
            <Input
              type="number"
              value={cameraPosition.x}
              onChange={(e) => setCameraPosition({ x: parseFloat(e.target.value) || 0 })}
              className="h-8 text-xs bg-white/50 dark:bg-slate-800/50"
              step="0.1"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y</Label>
            <Input
              type="number"
              value={cameraPosition.y}
              onChange={(e) => setCameraPosition({ y: parseFloat(e.target.value) || 0 })}
              className="h-8 text-xs bg-white/50 dark:bg-slate-800/50"
              step="0.1"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z</Label>
            <Input
              type="number"
              value={cameraPosition.z}
              onChange={(e) => setCameraPosition({ z: parseFloat(e.target.value) || 0 })}
              className="h-8 text-xs bg-white/50 dark:bg-slate-800/50"
              step="0.1"
            />
          </div>
        </div>
      </div>

      {/* Rotation Controls */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Rotation</Label>
        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {(cameraRotation.x * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[cameraRotation.x]}
              onValueChange={([value]) => setCameraRotation({ x: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {(cameraRotation.y * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[cameraRotation.y]}
              onValueChange={([value]) => setCameraRotation({ y: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {(cameraRotation.z * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[cameraRotation.z]}
              onValueChange={([value]) => setCameraRotation({ z: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Zoom Control */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <ZoomIn className="h-4 w-4 text-blue-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Zoom</Label>
          <span className="text-xs text-slate-500">{cameraZoom.toFixed(1)}x</span>
        </div>
        <Slider
          value={[cameraZoom]}
          onValueChange={([value]) => setCameraZoom(value)}
          min={0.1}
          max={5}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Reset Button */}
      <Button
        onClick={resetCamera}
        variant="outline"
        size="sm"
        className="w-full bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset Camera
      </Button>
    </div>
  )
}