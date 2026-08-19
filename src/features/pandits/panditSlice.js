import { createSlice } from '@reduxjs/toolkit';
import { pandits } from '../../data/mockData';

const marketplacePandits = pandits.filter(p => p.verified && p.authorized);

const initialState = {
  allPandits: marketplacePandits,
  filteredPandits: marketplacePandits,
  selectedPandit: null,
  filters: {
    location: '',
    pujaType: '',
    minPrice: 0,
    maxPrice: 50000,
    onlineAvailable: false,
  },
  loading: false,
  error: null,
};

const panditSlice = createSlice({
  name: 'pandits',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      
      // Apply filters
      let filtered = [...state.allPandits];
      
      // Filter by location
      if (state.filters.location) {
        filtered = filtered.filter(p => 
          p.location.city.toLowerCase().includes(state.filters.location.toLowerCase()) ||
          p.location.pincode.includes(state.filters.location)
        );
      }
      
      // Filter by puja type
      if (state.filters.pujaType) {
        const pujaId = parseInt(state.filters.pujaType);
        filtered = filtered.filter(p => 
          p.services.some(s => s.pujaId === pujaId)
        );
      }
      
      // Filter by price range
      filtered = filtered.filter(p => {
        const prices = p.services.map(s => s.price);
        const minPrice = Math.min(...prices);
        return minPrice >= state.filters.minPrice && minPrice <= state.filters.maxPrice;
      });
      
      // Filter by online availability
      if (state.filters.onlineAvailable) {
        filtered = filtered.filter(p => p.onlineAvailable);
      }
      
      state.filteredPandits = filtered;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.filteredPandits = state.allPandits;
    },
    selectPandit: (state, action) => {
      state.selectedPandit = state.allPandits.find(p => p.id === action.payload);
    },
    clearSelectedPandit: (state) => {
      state.selectedPandit = null;
    },
  },
});

export const {
  setFilters,
  clearFilters,
  selectPandit,
  clearSelectedPandit,
} = panditSlice.actions;

export default panditSlice.reducer;
