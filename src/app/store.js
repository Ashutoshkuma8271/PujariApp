import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import panditReducer from '../features/pandits/panditSlice';
import bookingReducer from '../features/bookings/bookingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    pandits: panditReducer,
    bookings: bookingReducer,
  },
});

export default store;
