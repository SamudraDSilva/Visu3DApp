import { create } from 'zustand'

export interface Vector3 {
  x: number
  y: number
  z: number
}

export interface ObjectState {
  position: Vector3
  rotation: Vector3
  scale: Vector3
  mirror: {
    x: boolean
    y: boolean
    z: boolean
  }
  colors: {
    front: string
    back: string
    left: string
    right: string
    top: string
    bottom: string
  }
  type: 'cube' | 'sphere' | 'cylinder' | 'cone' | 'torus' | 'octahedron' | 'tetrahedron'
}

export interface SceneState {
  cameraPosition: Vector3
  cameraRotation: Vector3
  cameraZoom: number
  mainObject: ObjectState
  backgroundObject: ObjectState & {
    opacity: number
  }
  animation: {
    isPlaying: boolean
    speed: number
  }
  cameraViewMode: 'free' | 'camera'

  // Actions
  setCameraPosition: (position: Partial<Vector3>) => void
  setCameraRotation: (rotation: Partial<Vector3>) => void
  setCameraZoom: (zoom: number) => void
  setMainObjectPosition: (position: Partial<Vector3>) => void
  setMainObjectRotation: (rotation: Partial<Vector3>) => void
  setMainObjectScale: (scale: Partial<Vector3>) => void
  setMainObjectMirror: (axis: 'x' | 'y' | 'z', value: boolean) => void
  setMainObjectColors: (colors: Partial<ObjectState['colors']>) => void
  setMainObjectType: (type: ObjectState['type']) => void
  setBackgroundObjectPosition: (position: Partial<Vector3>) => void
  setBackgroundObjectRotation: (rotation: Partial<Vector3>) => void
  setBackgroundObjectScale: (scale: Partial<Vector3>) => void
  setBackgroundObjectType: (type: ObjectState['type']) => void
  setBackgroundObjectOpacity: (opacity: number) => void
  setBackgroundObjectMirror: (axis: 'x' | 'y' | 'z', value: boolean) => void
  setBackgroundObjectColors: (colors: Partial<ObjectState['colors']>) => void
  setAnimation: (animation: Partial<SceneState['animation']>) => void
  resetCamera: () => void
  resetMainObject: () => void
  resetBackgroundObject: () => void
  resetAll: () => void
  loadPreset: (preset: string) => void
  setCameraVisible: (visible: boolean) => void
  cameraVisible: boolean
  setCameraViewMode: (mode: 'free' | 'camera') => void
  setQuickView: (view: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom') => void
}

const defaultCameraPosition = { x: 5, y: 5, z: 5 }
const defaultCameraRotation = { x: 0, y: 0, z: 0 }
const defaultMainObject: ObjectState = {
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  scale: { x: 1, y: 1, z: 1 },
  mirror: { x: false, y: false, z: false },
  type: 'cube',
  colors: {
    front: '#10b981',
    back: '#059669',
    left: '#047857',
    right: '#065f46',
    top: '#064e3b',
    bottom: '#022c22'
  }
}
const defaultBackgroundObject = {
  position: { x: 0, y: -3, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  scale: { x: 5, y: 1, z: 5 },
  mirror: { x: false, y: false, z: false },
  type: 'cube' as ObjectState['type'],
  opacity: 0.5,
  colors: {
    front: '#8b5cf6',
    back: '#7c3aed',
    left: '#6d28d9',
    right: '#5b21b6',
    top: '#4c1d95',
    bottom: '#3730a3'
  }
}

export const useSceneStore = create<SceneState>((set, get) => ({
  cameraPosition: defaultCameraPosition,
  cameraRotation: defaultCameraRotation,
  cameraZoom: 1,
  mainObject: defaultMainObject,
  backgroundObject: defaultBackgroundObject,
  animation: {
    isPlaying: false,
    speed: 1
  },
  cameraVisible: true,
  cameraViewMode: 'free',

  setCameraPosition: (position) => {
    set((state) => ({
      cameraPosition: { ...state.cameraPosition, ...position }
    }))
  },

  setCameraRotation: (rotation) => {
    set((state) => ({
      cameraRotation: { ...state.cameraRotation, ...rotation }
    }))
  },

  setCameraZoom: (zoom) => {
    set({ cameraZoom: zoom })
  },

  setCameraVisible: (visible) => {
    set({ cameraVisible: visible })
  },

  setCameraViewMode: (mode) => {
    set({ cameraViewMode: mode })
  },

  setQuickView: (view) => {
    const viewPositions = {
      front: { x: 0, y: 0, z: 10 },
      back: { x: 0, y: 0, z: -10 },
      left: { x: -10, y: 0, z: 0 },
      right: { x: 10, y: 0, z: 0 },
      top: { x: 0, y: 10, z: 0 },
      bottom: { x: 0, y: -10, z: 0 }
    }
    set({ cameraPosition: viewPositions[view] })
  },

  setMainObjectPosition: (position) => {
    set((state) => ({
      mainObject: {
        ...state.mainObject,
        position: { ...state.mainObject.position, ...position }
      }
    }))
  },

  setMainObjectRotation: (rotation) => {
    set((state) => ({
      mainObject: {
        ...state.mainObject,
        rotation: { ...state.mainObject.rotation, ...rotation }
      }
    }))
  },

  setMainObjectScale: (scale) => {
    set((state) => ({
      mainObject: {
        ...state.mainObject,
        scale: { ...state.mainObject.scale, ...scale }
      }
    }))
  },

  setMainObjectMirror: (axis, value) => {
    set((state) => ({
      mainObject: {
        ...state.mainObject,
        mirror: { ...state.mainObject.mirror, [axis]: value }
      }
    }))
  },

  setMainObjectColors: (colors) => {
    set((state) => ({
      mainObject: {
        ...state.mainObject,
        colors: { ...state.mainObject.colors, ...colors }
      }
    }))
  },

  setMainObjectType: (type) => {
    set((state) => ({
      mainObject: { ...state.mainObject, type }
    }))
  },

  setBackgroundObjectPosition: (position) => {
    set((state) => ({
      backgroundObject: {
        ...state.backgroundObject,
        position: { ...state.backgroundObject.position, ...position }
      }
    }))
  },

  setBackgroundObjectRotation: (rotation) => {
    set((state) => ({
      backgroundObject: {
        ...state.backgroundObject,
        rotation: { ...state.backgroundObject.rotation, ...rotation }
      }
    }))
  },

  setBackgroundObjectScale: (scale) => {
    set((state) => ({
      backgroundObject: {
        ...state.backgroundObject,
        scale: { ...state.backgroundObject.scale, ...scale }
      }
    }))
  },

  setBackgroundObjectType: (type) => {
    set((state) => ({
      backgroundObject: { ...state.backgroundObject, type }
    }))
  },

  setBackgroundObjectOpacity: (opacity) => {
    set((state) => ({
      backgroundObject: { ...state.backgroundObject, opacity }
    }))
  },

  setBackgroundObjectMirror: (axis, value) => {
    set((state) => ({
      backgroundObject: {
        ...state.backgroundObject,
        mirror: { ...state.backgroundObject.mirror, [axis]: value }
      }
    }))
  },

  setBackgroundObjectColors: (colors) => {
    set((state) => ({
      backgroundObject: {
        ...state.backgroundObject,
        colors: { ...state.backgroundObject.colors, ...colors }
      }
    }))
  },

  setAnimation: (animation) => {
    set((state) => ({
      animation: { ...state.animation, ...animation }
    }))
  },

  resetCamera: () => {
    set({
      cameraPosition: defaultCameraPosition,
      cameraRotation: defaultCameraRotation,
      cameraZoom: 1
    })
  },

  resetMainObject: () => {
    set({ mainObject: defaultMainObject })
  },

  resetBackgroundObject: () => {
    set({ backgroundObject: defaultBackgroundObject })
  },

  resetAll: () => {
    set({
      cameraPosition: defaultCameraPosition,
      cameraRotation: defaultCameraRotation,
      cameraZoom: 1,
      mainObject: defaultMainObject,
      backgroundObject: defaultBackgroundObject,
      animation: { isPlaying: false, speed: 1 }
    })
  },

  loadPreset: (preset) => {
    const presets = {
      'default': {
        cameraPosition: defaultCameraPosition,
        mainObject: defaultMainObject,
        backgroundObject: defaultBackgroundObject
      },
      'top-down': {
        cameraPosition: { x: 0, y: 10, z: 0 },
        mainObject: { ...defaultMainObject, rotation: { x: 0, y: Math.PI / 4, z: 0 } },
        backgroundObject: defaultBackgroundObject
      },
      'isometric': {
        cameraPosition: { x: 7, y: 7, z: 7 },
        mainObject: { ...defaultMainObject, rotation: { x: Math.PI / 6, y: Math.PI / 4, z: 0 } },
        backgroundObject: { ...defaultBackgroundObject, type: 'sphere' }
      },
      'side-view': {
        cameraPosition: { x: 10, y: 0, z: 0 },
        mainObject: defaultMainObject,
        backgroundObject: defaultBackgroundObject
      }
    }

    const selectedPreset = presets[preset as keyof typeof presets]
    if (selectedPreset) {
      set({
        cameraPosition: selectedPreset.cameraPosition,
        mainObject: selectedPreset.mainObject,
        backgroundObject: selectedPreset.backgroundObject
      })
    }
  }
}))