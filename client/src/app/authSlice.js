import { createSlice } from '@reduxjs/toolkit'
import { getStoredUser, clearStoredUser, storeUser } from '../utils/token.js'

const storedUser = getStoredUser()

const initialState = {
  user: storedUser,
  role: storedUser?.role || null,
  isAuthenticated: Boolean(storedUser),
  initialized: Boolean(storedUser),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const user = action.payload?.user || action.payload || null
      state.user = user
      state.role = user?.role || null
      state.isAuthenticated = Boolean(user)
      state.initialized = true
      if (user) {
        storeUser(user)
      } else {
        clearStoredUser()
      }
    },
    clearCredentials: (state) => {
      state.user = null
      state.role = null
      state.isAuthenticated = false
      state.initialized = true
      clearStoredUser()
    },
    setAuthInitialized: (state) => {
      state.initialized = true
    },
  },
})

export const { setCredentials, clearCredentials, setAuthInitialized } =
  authSlice.actions
export default authSlice.reducer
