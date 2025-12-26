import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../services/api'

export interface Plant {
  _id?: string
  id?: string
  designId: string
  type: string
  name: string
  x: number
  y: number
  rotation: number
  spacing: number
  metadata?: Record<string, any>
}

export interface Design {
  _id: string
  userId: string
  name: string
  width: number
  height: number
  createdAt?: string
  updatedAt?: string
}

interface DesignState {
  currentDesign: Design | null
  designs: Design[]
  plants: Plant[]
  loading: boolean
  error: string | null
}

const initialState: DesignState = {
  currentDesign: null,
  designs: [],
  plants: [],
  loading: false,
  error: null,
}

export const fetchDesigns = createAsyncThunk('design/fetchDesigns', async () => {
  const response = await api.get('/designs')
  return response.data
})

export const createDesign = createAsyncThunk(
  'design/createDesign',
  async (data: { name: string; width?: number; height?: number }) => {
    const response = await api.post('/designs', data)
    return response.data
  }
)

export const fetchDesign = createAsyncThunk('design/fetchDesign', async (id: string) => {
  const response = await api.get(`/designs/${id}`)
  return response.data
})

export const updateDesign = createAsyncThunk(
  'design/updateDesign',
  async ({ id, data }: { id: string; data: Partial<Design> }) => {
    const response = await api.patch(`/designs/${id}`, data)
    return response.data
  }
)

export const deleteDesign = createAsyncThunk('design/deleteDesign', async (id: string) => {
  await api.delete(`/designs/${id}`)
  return id
})

export const fetchPlants = createAsyncThunk('design/fetchPlants', async (designId: string) => {
  const response = await api.get(`/designs/${designId}/plants`)
  return response.data
})

export const createPlant = createAsyncThunk(
  'design/createPlant',
  async ({ designId, plant }: { designId: string; plant: Partial<Plant> }) => {
    const response = await api.post(`/designs/${designId}/plants`, plant)
    return response.data
  }
)

export const updatePlant = createAsyncThunk(
  'design/updatePlant',
  async ({ id, plant }: { id: string; plant: Partial<Plant> }) => {
    const response = await api.patch(`/plants/${id}`, plant)
    return response.data
  }
)

export const deletePlant = createAsyncThunk('design/deletePlant', async (id: string) => {
  await api.delete(`/plants/${id}`)
  return id
})

const designSlice = createSlice({
  name: 'design',
  initialState,
  reducers: {
    setCurrentDesign: (state, action: PayloadAction<Design | null>) => {
      state.currentDesign = action.payload
    },
    clearPlants: (state) => {
      state.plants = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDesigns.fulfilled, (state, action) => {
        state.designs = action.payload
      })
      .addCase(createDesign.fulfilled, (state, action) => {
        state.designs.push(action.payload)
        state.currentDesign = action.payload
      })
      .addCase(fetchDesign.fulfilled, (state, action) => {
        state.currentDesign = action.payload
      })
      .addCase(updateDesign.fulfilled, (state, action) => {
        const index = state.designs.findIndex((d) => d._id === action.payload._id)
        if (index !== -1) {
          state.designs[index] = action.payload
        }
        if (state.currentDesign?._id === action.payload._id) {
          state.currentDesign = action.payload
        }
      })
      .addCase(deleteDesign.fulfilled, (state, action) => {
        state.designs = state.designs.filter((d) => d._id !== action.payload)
        if (state.currentDesign?._id === action.payload) {
          state.currentDesign = null
          state.plants = []
        }
      })
      .addCase(fetchPlants.fulfilled, (state, action) => {
        state.plants = action.payload
      })
      .addCase(createPlant.fulfilled, (state, action) => {
        state.plants.push(action.payload)
      })
      .addCase(updatePlant.fulfilled, (state, action) => {
        const index = state.plants.findIndex((p) => (p._id || p.id) === action.payload._id)
        if (index !== -1) {
          state.plants[index] = action.payload
        }
      })
      .addCase(deletePlant.fulfilled, (state, action) => {
        state.plants = state.plants.filter((p) => (p._id || p.id) !== action.payload)
      })
  },
})

export const { setCurrentDesign, clearPlants } = designSlice.actions
export default designSlice.reducer

