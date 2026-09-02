import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('user'),
  userType: localStorage.getItem('userType') || null, // 'bhakt' | 'pandit' | 'admin'
  authorizationStatus: localStorage.getItem('authorizationStatus') || 'none',
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.userType = action.payload.userType || action.payload.user?.userType || 'bhakt';
      state.authorizationStatus = action.payload.authorizationStatus || action.payload.user?.authorizationStatus || 'none';
      state.error = null;
      
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('userType', state.userType);
      localStorage.setItem('authorizationStatus', state.authorizationStatus);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.userType = null;
      state.authorizationStatus = 'none';
      state.error = null;
      
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
      localStorage.removeItem('authorizationStatus');
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      if (action.payload.userType) {
        state.userType = action.payload.userType;
        localStorage.setItem('userType', action.payload.userType);
      }
      if (action.payload.authorizationStatus) {
        state.authorizationStatus = action.payload.authorizationStatus;
        localStorage.setItem('authorizationStatus', action.payload.authorizationStatus);
      }
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    setAuthorizationStatus: (state, action) => {
      state.authorizationStatus = action.payload;
      if (state.user) {
        state.user.authorizationStatus = action.payload;
        localStorage.setItem('user', JSON.stringify(state.user));
      }
      localStorage.setItem('authorizationStatus', action.payload);
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateProfile,
  setAuthorizationStatus,
} = authSlice.actions;

export default authSlice.reducer;
