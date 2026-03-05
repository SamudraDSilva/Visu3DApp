import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSceneStore } from '@/stores/sceneStore'
import { Move3D, RotateCw, Scale, RefreshCcw, RotateCcw, Play, Pause, FlipHorizontal, Palette } from 'lucide-react'

export function MainObjectControls() {
  const {
    mainObject,
    animation,
    setMainObjectPosition,
    setMainObjectRotation,
    setMainObjectScale,
    setMainObjectMirror,
    setMainObjectColors,
    setMainObjectType,
    setAnimation,
    resetMainObject
  } = useSceneStore()

  return (
    <div className="space-y-4">
      {/* Object Type Selector */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Object Type</Label>
        <Select value={mainObject.type} onValueChange={setMainObjectType}>
          <SelectTrigger className="bg-white/50 dark:bg-slate-800/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-slate-800">
            <SelectItem value="cube">Cube</SelectItem>
            <SelectItem value="sphere">Sphere</SelectItem>
            <SelectItem value="cylinder">Cylinder</SelectItem>
            <SelectItem value="cone">Cone</SelectItem>
            <SelectItem value="torus">Torus</SelectItem>
            <SelectItem value="octahedron">Octahedron</SelectItem>
            <SelectItem value="tetrahedron">Tetrahedron</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Color Controls */}
      {mainObject.type === 'cube' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-emerald-600" />
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Colors</Label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Front</Label>
              <Input
                type="color"
                value={mainObject.colors.front}
                onChange={(e) => setMainObjectColors({ front: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Back</Label>
              <Input
                type="color"
                value={mainObject.colors.back}
                onChange={(e) => setMainObjectColors({ back: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Left</Label>
              <Input
                type="color"
                value={mainObject.colors.left}
                onChange={(e) => setMainObjectColors({ left: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Right</Label>
              <Input
                type="color"
                value={mainObject.colors.right}
                onChange={(e) => setMainObjectColors({ right: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Top</Label>
              <Input
                type="color"
                value={mainObject.colors.top}
                onChange={(e) => setMainObjectColors({ top: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Bottom</Label>
              <Input
                type="color"
                value={mainObject.colors.bottom}
                onChange={(e) => setMainObjectColors({ bottom: e.target.value })}
                className="h-8 w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Single Color for Non-Cube Objects */}
      {mainObject.type !== 'cube' && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-emerald-600" />
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Color</Label>
          </div>
          <Input
            type="color"
            value={mainObject.colors.front}
            onChange={(e) => setMainObjectColors({ front: e.target.value })}
            className="h-8 w-full"
          />
        </div>
      )}

      {/* Position Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Move3D className="h-4 w-4 text-emerald-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Position</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {mainObject.position.x.toFixed(1)}</Label>
            <Slider
              value={[mainObject.position.x]}
              onValueChange={([value]) => setMainObjectPosition({ x: value })}
              min={-10}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {mainObject.position.y.toFixed(1)}</Label>
            <Slider
              value={[mainObject.position.y]}
              onValueChange={([value]) => setMainObjectPosition({ y: value })}
              min={-10}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {mainObject.position.z.toFixed(1)}</Label>
            <Slider
              value={[mainObject.position.z]}
              onValueChange={([value]) => setMainObjectPosition({ z: value })}
              min={-10}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Rotation Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <RotateCw className="h-4 w-4 text-emerald-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Rotation</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {(mainObject.rotation.x * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[mainObject.rotation.x]}
              onValueChange={([value]) => setMainObjectRotation({ x: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {(mainObject.rotation.y * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[mainObject.rotation.y]}
              onValueChange={([value]) => setMainObjectRotation({ y: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {(mainObject.rotation.z * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[mainObject.rotation.z]}
              onValueChange={([value]) => setMainObjectRotation({ z: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Scale Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-emerald-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Scale</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Uniform: {mainObject.scale.x.toFixed(1)}x</Label>
            <Slider
              value={[mainObject.scale.x]}
              onValueChange={([value]) => setMainObjectScale({ x: value, y: value, z: value })}
              min={0.1}
              max={3}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Mirror Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <FlipHorizontal className="h-4 w-4 text-emerald-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Mirror</Label>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Switch
              checked={mainObject.mirror.x}
              onCheckedChange={(checked) => setMainObjectMirror('x', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">X-Axis</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={mainObject.mirror.y}
              onCheckedChange={(checked) => setMainObjectMirror('y', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y-Axis</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={mainObject.mirror.z}
              onCheckedChange={(checked) => setMainObjectMirror('z', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z-Axis</Label>
          </div>
        </div>
      </div>

      {/* Animation Controls */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Animation</Label>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setAnimation({ isPlaying: !animation.isPlaying })}
            variant="outline"
            size="sm"
            className="bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70"
          >
            {animation.isPlaying ? (
              <Pause className="h-4 w-4 mr-2" />
            ) : (
              <Play className="h-4 w-4 mr-2" />
            )}
            {animation.isPlaying ? 'Pause' : 'Play'}
          </Button>
        </div>

        <div>
          <Label className="text-xs text-slate-600 dark:text-slate-400">Speed: {animation.speed.toFixed(1)}x</Label>
          <Slider
            value={[animation.speed]}
            onValueChange={([value]) => setAnimation({ speed: value })}
            min={0.1}
            max={3}
            step={0.1}
            className="w-full"
          />
        </div>
      </div>

      {/* Reset Button */}
      <Button
        onClick={resetMainObject}
        variant="outline"
        size="sm"
        className="w-full bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70 border-emerald-200 hover:border-emerald-300 text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset Object
      </Button>
    </div>
  )
}