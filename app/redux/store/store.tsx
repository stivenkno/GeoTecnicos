// store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import techniciansReducer from '../slices/techniciansSlice';
import servicesReducer from '../slices/servicesSlice';

export const store = configureStore({
  reducer: {
    technicians: techniciansReducer,
    services: servicesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;