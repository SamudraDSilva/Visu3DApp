import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSceneStore } from '@/stores/sceneStore'
import { Move3D, RotateCw, Scale, RefreshCcw, RotateCcw, Eye, FlipHorizontal, Palette } from 'lucide-react'

export function BackgroundObjectControls() {
  const {
    backgroundObject,
    setBackgroundObjectPosition,
    setBackgroundObjectRotation,
    setBackgroundObjectScale,
    setBackgroundObjectType,
    setBackgroundObjectOpacity,
    setBackgroundObjectMirror,
    setBackgroundObjectColors,
    resetBackgroundObject
  } = useSceneStore()

  return (
    <div className="space-y-4">
      {/* Object Type Selector */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Object Type</Label>
        <Select value={backgroundObject.type} onValueChange={setBackgroundObjectType}>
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
      {backgroundObject.type === 'cube' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-purple-600" />
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Colors</Label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Front</Label>
              <Input
                type="color"
                value={backgroundObject.colors.front}
                onChange={(e) => setBackgroundObjectColors({ front: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Back</Label>
              <Input
                type="color"
                value={backgroundObject.colors.back}
                onChange={(e) => setBackgroundObjectColors({ back: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Left</Label>
              <Input
                type="color"
                value={backgroundObject.colors.left}
                onChange={(e) => setBackgroundObjectColors({ left: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Right</Label>
              <Input
                type="color"
                value={backgroundObject.colors.right}
                onChange={(e) => setBackgroundObjectColors({ right: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Top</Label>
              <Input
                type="color"
                value={backgroundObject.colors.top}
                onChange={(e) => setBackgroundObjectColors({ top: e.target.value })}
                className="h-8 w-full"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-600 dark:text-slate-400">Bottom</Label>
              <Input
                type="color"
                value={backgroundObject.colors.bottom}
                onChange={(e) => setBackgroundObjectColors({ bottom: e.target.value })}
                className="h-8 w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Single Color for Non-Cube Objects */}
      {backgroundObject.type !== 'cube' && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-purple-600" />
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Color</Label>
          </div>
          <Input
            type="color"
            value={backgroundObject.colors.front}
            onChange={(e) => setBackgroundObjectColors({ front: e.target.value })}
            className="h-8 w-full"
          />
        </div>
      )}

      {/* Position Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Move3D className="h-4 w-4 text-purple-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Position</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {backgroundObject.position.x.toFixed(1)}</Label>
            <Slider
              value={[backgroundObject.position.x]}
              onValueChange={([value]) => setBackgroundObjectPosition({ x: value })}
              min={-10}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {backgroundObject.position.y.toFixed(1)}</Label>
            <Slider
              value={[backgroundObject.position.y]}
              onValueChange={([value]) => setBackgroundObjectPosition({ y: value })}
              min={-10}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {backgroundObject.position.z.toFixed(1)}</Label>
            <Slider
              value={[backgroundObject.position.z]}
              onValueChange={([value]) => setBackgroundObjectPosition({ z: value })}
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
          <RotateCw className="h-4 w-4 text-purple-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Rotation</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">X: {(backgroundObject.rotation.x * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[backgroundObject.rotation.x]}
              onValueChange={([value]) => setBackgroundObjectRotation({ x: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y: {(backgroundObject.rotation.y * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[backgroundObject.rotation.y]}
              onValueChange={([value]) => setBackgroundObjectRotation({ y: value })}
              min={0}
              max={Math.PI * 2}
              step={0.1}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z: {(backgroundObject.rotation.z * 180 / Math.PI).toFixed(0)}°</Label>
            <Slider
              value={[backgroundObject.rotation.z]}
              onValueChange={([value]) => setBackgroundObjectRotation({ z: value })}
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
          <Scale className="h-4 w-4 text-purple-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Scale</Label>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-xs text-slate-600 dark:text-slate-400">Uniform: {backgroundObject.scale.x.toFixed(1)}x</Label>
            <Slider
              value={[backgroundObject.scale.x]}
              onValueChange={([value]) => setBackgroundObjectScale({ x: value, y: value, z: value })}
              min={0.1}
              max={5}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Opacity Control */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-purple-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Opacity</Label>
          <span className="text-xs text-slate-500">{(backgroundObject.opacity * 100).toFixed(0)}%</span>
        </div>
        <Slider
          value={[backgroundObject.opacity]}
          onValueChange={([value]) => setBackgroundObjectOpacity(value)}
          min={0}
          max={1}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Mirror Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <FlipHorizontal className="h-4 w-4 text-purple-600" />
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Mirror</Label>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Switch
              checked={backgroundObject.mirror.x}
              onCheckedChange={(checked) => setBackgroundObjectMirror('x', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">X-Axis</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={backgroundObject.mirror.y}
              onCheckedChange={(checked) => setBackgroundObjectMirror('y', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">Y-Axis</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={backgroundObject.mirror.z}
              onCheckedChange={(checked) => setBackgroundObjectMirror('z', checked)}
            />
            <Label className="text-xs text-slate-600 dark:text-slate-400">Z-Axis</Label>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <Button
        onClick={resetBackgroundObject}
        variant="outline"
        size="sm"
        className="w-full bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70 border-purple-200 hover:border-purple-300 text-purple-700 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset Object
      </Button>
    </div>
  )
}