import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Product {
  id: string
  title: string
  brand: string
  category: string
  price: number
  currency: string
  rating: number
  reviewsCount: number
  images: string[]
  purchaseLinks: Array<{
    store: string
    url: string
    price: number
  }>
  specifications: Record<string, any>
  rank: number
  finalScore: number
  confidence: number
  explanation: string
  explanationHi?: string
}

interface RecommendationsState {
  products: Product[]
  query: string
  category: string
  isLoading: boolean
  error: string | null
  processingTime: number
  cacheHit: boolean
  viewMode: 'cards' | 'comparison'
}

const initialState: RecommendationsState = {
  products: [],
  query: '',
  category: '',
  isLoading: false,
  error: null,
  processingTime: 0,
  cacheHit: false,
  viewMode: 'cards',
}

export const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
      if (action.payload) {
        state.error = null
      }
    },
    setRecommendations: (state, action: PayloadAction<{
      products: Product[]
      query: string
      category: string
      processingTime: number
      cacheHit: boolean
    }>) => {
      state.products = action.payload.products
      state.query = action.payload.query
      state.category = action.payload.category
      state.processingTime = action.payload.processingTime
      state.cacheHit = action.payload.cacheHit
      state.isLoading = false
      state.error = null
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    setViewMode: (state, action: PayloadAction<'cards' | 'comparison'>) => {
      state.viewMode = action.payload
    },
    clearRecommendations: (state) => {
      state.products = []
      state.query = ''
      state.category = ''
      state.error = null
      state.processingTime = 0
      state.cacheHit = false
    },
  },
})

export const {
  setLoading,
  setRecommendations,
  setError,
  setViewMode,
  clearRecommendations,
} = recommendationsSlice.actions