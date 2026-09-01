import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { setFilters, clearFilters } from '../features/pandits/panditSlice';
import { pujaTypes } from '../data/mockData';
import PanditCard from '../components/pandits/PanditCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import BackButton from '../components/common/BackButton';

const Search = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { filteredPandits, filters } = useSelector((state) => state.pandits);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);

  useEffect(() => {
    if (location.state?.pujaType) {
      dispatch(setFilters({ pujaType: location.state.pujaType.toString() }));
    }
    if (location.state?.location) {
      dispatch(setFilters({ location: location.state.location }));
    }
    setTimeout(() => setLoading(false), 800);
  }, [location, dispatch]);

  const handleFilterChange = (filterName, value) => {
    dispatch(setFilters({ [filterName]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Find Your Perfect Pandit
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {filteredPandits.length} pandits available
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <div className="p-6 space-y-6">
                {/* Mobile Toggle */}
                <div className="flex items-center justify-between lg:hidden">
                  <h2 className="font-display text-xl font-bold">Filters</h2>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="text-devotional-saffron"
                  >
                    {showFilters ? 'Hide' : 'Show'}
                  </button>
                </div>

                <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold hidden lg:block">Filters</h2>
                    <button
                      onClick={handleClearFilters}
                      className="text-sm text-devotional-saffron hover:text-devotional-sacred"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* Location Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      placeholder="City or pincode"
                      className="input-field"
                    />
                  </div>

                  {/* Puja Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Puja Type
                    </label>
                    <select
                      value={filters.pujaType}
                      onChange={(e) => handleFilterChange('pujaType', e.target.value)}
                      className="input-field"
                    >
                      <option value="">All Pujas</option>
                      {pujaTypes.map((puja) => (
                        <option key={puja.id} value={puja.id}>
                          {puja.icon} {puja.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Price Range
                    </label>
                    <div className="space-y-3">
                      <div>
                        <input
                          type="range"
                          min="0"
                          max="50000"
                          step="500"
                          value={filters.minPrice}
                          onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
                          <span>Min: ₹{filters.minPrice}</span>
                        </div>
                      </div>
                      <div>
                        <input
                          type="range"
                          min="0"
                          max="50000"
                          step="500"
                          value={filters.maxPrice}
                          onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
                          <span>Max: ₹{filters.maxPrice}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Online Available Filter */}
                  <div>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.onlineAvailable}
                        onChange={(e) => handleFilterChange('onlineAvailable', e.target.checked)}
                        className="h-4 w-4 text-devotional-saffron focus:ring-devotional-saffron border-gray-300 rounded"
                      />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        📹 Online Puja Available
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pandits List */}
          <div className="lg:col-span-3">
            {loading ? (
              <LoadingSkeleton count={6} />
            ) : filteredPandits.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPandits.map((pandit) => (
                  <PanditCard key={pandit.id} pandit={pandit} />
                ))}
              </div>
            ) : (
              <div className="card p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  No Pandits Found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your filters to see more results
                </p>
                <button onClick={handleClearFilters} className="btn-primary">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
