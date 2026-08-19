import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  bookings: [],
  currentBooking: null,
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setBookings: (state, action) => {
      state.bookings = action.payload;
    },
    createBookingStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createBookingSuccess: (state, action) => {
      state.loading = false;
      state.bookings.push(action.payload);
      state.currentBooking = action.payload;
    },
    createBookingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateBookingStatus: (state, action) => {
      const { bookingId, status } = action.payload;
      const booking = state.bookings.find(b => b.id === bookingId);
      if (booking) {
        booking.status = status;
      }
    },
    updatePaymentStatus: (state, action) => {
      const { bookingId, paymentStatus } = action.payload;
      const booking = state.bookings.find(b => b.id === bookingId);
      if (booking) {
        booking.paymentStatus = paymentStatus;
      }
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = null;
    },
  },
});

export const {
  setBookings,
  createBookingStart,
  createBookingSuccess,
  createBookingFailure,
  updateBookingStatus,
  updatePaymentStatus,
  clearCurrentBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
