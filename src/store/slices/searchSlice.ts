import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface SearchState {
  query: string
  suggestions: string[]
  isLoading: boolean
  recentSearches: string[]
  language: 'en' | 'hi'
}

const initialState: SearchState = {
  query: '',
  suggestions: [],
  isLoading: false,
  recentSearches: [],
  language: 'en',
}

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
    setSuggestions: (state, action: PayloadAction<string[]>) => {
      state.suggestions = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    addRecentSearch: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim()
      if (query && !state.recentSearches.includes(query)) {
        state.recentSearches.unshift(query)
        state.recentSearches = state.recentSearches.slice(0, 10) // Keep only 10 recent searches
      }
    },
    clearRecentSearches: (state) => {
      state.recentSearches = []
    },
    setLanguage: (state, action: PayloadAction<'en' | 'hi'>) => {
      state.language = action.payload
    },
  },
})

export const {
  setQuery,
  setSuggestions,
  setLoading,
  addRecentSearch,
  clearRecentSearches,
  setLanguage,
} = searchSlice.actions