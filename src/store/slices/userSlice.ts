import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserPreferences {
  priceRanges: Record<string, { min: number; max: number }>
  favoriteBrands: string[]
  preferredCategories: string[]
  language: 'en' | 'hi'
  notificationSettings: {
    priceAlerts: boolean
    newRecommendations: boolean
    email: boolean
    inApp: boolean
  }
}

interface User {
  id: string
  email: string
  preferences: UserPreferences
  isAuthenticated: boolean
}

interface UserState {
  user: User | null
  isLoading: boolean
  error: string | null
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.error = null
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.isLoading = false
    },
    updatePreferences: (state, action: PayloadAction<Partial<UserPreferences>>) => {
      if (state.user) {
        state.user.preferences = { ...state.user.preferences, ...action.payload }
      }
    },
    logout: (state) => {
      state.user = null
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
  setUser,
  setLoading,
  setError,
  updatePreferences,
  logout,
  clearError,
} = userSlice.actions