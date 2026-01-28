import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import panditReducer from './panditSlice';
import bookingReducer from './bookingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    pandits: panditReducer,
    bookings: bookingReducer,
  },
});

export default store;
