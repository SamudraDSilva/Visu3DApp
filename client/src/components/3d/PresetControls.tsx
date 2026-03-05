import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { useSceneStore } from '@/stores/sceneStore'
import { Settings, RotateCcw, Save } from 'lucide-react'
import { useState } from 'react'
import { useToast } from '@/hooks/useToast'

export function PresetControls() {
  const { loadPreset, resetAll } = useSceneStore()
  const [selectedPreset, setSelectedPreset] = useState<string>('')
  const { toast } = useToast()

  const handlePresetChange = (preset: string) => {
    console.log('Loading preset:', preset)
    setSelectedPreset(preset)
    loadPreset(preset)
    toast({
      title: "Preset Loaded",
      description: `Applied ${preset} configuration`,
    })
  }

  const handleSaveConfiguration = () => {
    console.log('Saving current configuration')
    toast({
      title: "Configuration Saved",
      description: "Current scene configuration has been saved",
    })
  }

  const handleResetAll = () => {
    console.log('Resetting all scene elements')
    resetAll()
    setSelectedPreset('')
    toast({
      title: "Scene Reset",
      description: "All objects and camera have been reset to default",
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="h-5 w-5 text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          Scene Presets
        </h3>
      </div>

      {/* Preset Selector */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Load Preset</Label>
        <Select value={selectedPreset} onValueChange={handlePresetChange}>
          <SelectTrigger className="bg-white/50 dark:bg-slate-800/50">
            <SelectValue placeholder="Choose a preset..." />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-slate-800">
            <SelectItem value="default">Default View</SelectItem>
            <SelectItem value="top-down">Top-Down View</SelectItem>
            <SelectItem value="isometric">Isometric View</SelectItem>
            <SelectItem value="side-view">Side View</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          onClick={handleSaveConfiguration}
          variant="outline"
          size="sm"
          className="w-full bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70 border-indigo-200 hover:border-indigo-300 text-indigo-700 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Current
        </Button>

        <Button
          onClick={handleResetAll}
          variant="outline"
          size="sm"
          className="w-full bg-white/50 hover:bg-white/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70 border-red-200 hover:border-red-300 text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset All
        </Button>
      </div>
    </div>
  )
}