
import { createSlice } from '@reduxjs/toolkit'

export interface User {
  id: number
  name: string
  age: number
  email: string
  phone: string
  city: string
  status: string
  image: string
}

export interface CounterState {
  Data: User[]
}

const initialState: CounterState = {

  Data: [
    {
      id: 1,
      name: 'John Smith',
      age: 25,
      email: 'john@gmail.com',
      phone: '+992 900 111 222',
      city: 'Dushanbe',
      status: 'Active',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      id: 2,
      name: 'Emma Wilson',
      age: 22,
      email: 'emma@gmail.com',
      phone: '+992 900 333 444',
      city: 'Khujand',
      status: 'Inactive',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      id: 3,
      name: 'Michael Brown',
      age: 30,
      email: 'michael@gmail.com',
      phone: '+992 900 555 666',
      city: 'Kulob',
      status: 'Active',
      image: 'https://i.pravatar.cc/150?img=33'
    }
  ]
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,

  reducers: {

    addData:  (state, {payload}) => {
            state.Data = [...state.Data, payload]
        },

    deletedData: (state, action) => {
      state.Data = state.Data.filter(e => e.id !== action.payload)
    },

    editData: (state, action) => {
      state.Data = state.Data.map(e =>e.id === action.payload.id ? action.payload : e)
    }
  }
})

export const {addData,deletedData,editData} = counterSlice.actions

export default counterSlice.reducer
