import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import { setAuthToken } from './api/axios';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

store.subscribe(() => {
  setAuthToken(store.getState().auth.token);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
