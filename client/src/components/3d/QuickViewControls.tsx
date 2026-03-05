import { Button } from '@/components/ui/button'
import { useSceneStore } from '@/stores/sceneStore'
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'

export function QuickViewControls() {
  const { setQuickView } = useSceneStore()

  return (
    <div className="absolute top-4 right-4 z-10">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/20 rounded-lg p-2 shadow-lg">
        <div className="grid grid-cols-3 gap-1">
          {/* Top row */}
          <div></div>
          <Button
            onClick={() => setQuickView('top')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Top View"
          >
            <ArrowUp className="h-4 w-4 text-blue-600" />
          </Button>
          <div></div>

          {/* Middle row */}
          <Button
            onClick={() => setQuickView('left')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Left View"
          >
            <ArrowLeft className="h-4 w-4 text-blue-600" />
          </Button>
          <Button
            onClick={() => setQuickView('front')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Front View"
          >
            <Eye className="h-4 w-4 text-blue-600" />
          </Button>
          <Button
            onClick={() => setQuickView('right')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Right View"
          >
            <ArrowRight className="h-4 w-4 text-blue-600" />
          </Button>

          {/* Bottom row */}
          <div></div>
          <Button
            onClick={() => setQuickView('bottom')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Bottom View"
          >
            <ArrowDown className="h-4 w-4 text-blue-600" />
          </Button>
          <Button
            onClick={() => setQuickView('back')}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            title="Back View"
          >
            <EyeOff className="h-4 w-4 text-blue-600" />
          </Button>
        </div>
      </div>
    </div>
  )
}