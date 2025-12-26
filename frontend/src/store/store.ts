import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import designReducer from './slices/designSlice'
import canvasReducer from './slices/canvasSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    design: designReducer,
    canvas: canvasReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

