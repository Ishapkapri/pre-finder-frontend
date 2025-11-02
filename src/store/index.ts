import { configureStore } from '@reduxjs/toolkit'
import { searchSlice } from './slices/searchSlice'
import { userSlice } from './slices/userSlice'
import { recommendationsSlice } from './slices/recommendationsSlice'

export const store = configureStore({
  reducer: {
    search: searchSlice.reducer,
    user: userSlice.reducer,
    recommendations: recommendationsSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch