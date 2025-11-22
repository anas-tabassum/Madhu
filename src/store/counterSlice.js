import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
        state.value += 1
    },
    decrement: (state) => {
        state.value -= 1
    },
  },
})

export const { increment, decrement } = counterSlice.actions

export default counterSlice.reducer


// createSlice(Parameter 1 => name, Parameter 2 => initial value, Parameter 3 => methods or functions)