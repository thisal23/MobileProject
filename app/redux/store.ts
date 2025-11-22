import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/redux/authSlice';
import sportsReducer from '../features/sports/redux/sportsSlice';
import favoritesReducer from '../features/favorites/redux/favoritesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    sports: sportsReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;




