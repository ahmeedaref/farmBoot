import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CanvasState {
  zoom: number
  panX: number
  panY: number
  gridSpacing: number
  snapToGrid: boolean
  selectedPlantId: string | null
  showCoordinates: boolean
}

const initialState: CanvasState = {
  zoom: 1,
  panX: 0,
  panY: 0,
  gridSpacing: 100,
  snapToGrid: true,
  selectedPlantId: null,
  showCoordinates: true,
}

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.1, Math.min(5, action.payload))
    },
    setPan: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.panX = action.payload.x
      state.panY = action.payload.y
    },
    setGridSpacing: (state, action: PayloadAction<number>) => {
      state.gridSpacing = action.payload
    },
    setSnapToGrid: (state, action: PayloadAction<boolean>) => {
      state.snapToGrid = action.payload
    },
    setSelectedPlantId: (state, action: PayloadAction<string | null>) => {
      state.selectedPlantId = action.payload
    },
    setShowCoordinates: (state, action: PayloadAction<boolean>) => {
      state.showCoordinates = action.payload
    },
    resetCanvas: (state) => {
      state.zoom = 1
      state.panX = 0
      state.panY = 0
    },
  },
})

export const {
  setZoom,
  setPan,
  setGridSpacing,
  setSnapToGrid,
  setSelectedPlantId,
  setShowCoordinates,
  resetCanvas,
} = canvasSlice.actions
export default canvasSlice.reducer

