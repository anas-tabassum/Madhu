import { configureStore } from '@reduxjs/toolkit'
import counterSlice from '../store/counterSlice'

export const store = configureStore({
  reducer: {
    counterStore: counterSlice,
  },
})
