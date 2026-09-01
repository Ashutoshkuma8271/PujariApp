import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pujaTypes } from '../data/mockData';
import PujaCard from '../components/puja/PujaCard';
import BackButton from '../components/common/BackButton';

const PujaList = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(pujaTypes.map(p => p.category))];

  const filteredPujas = selectedCategory === 'all' 
    ? pujaTypes 
    : pujaTypes.filter(p => p.category === selectedCategory);

  const handlePujaClick = (puja) => {
    navigate('/search', { state: { pujaType: puja.id } });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton label="Back to Home" to="/" />

        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🕉️</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            All Puja Types
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore traditional Hindu ceremonies and rituals for every occasion
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-devotional-saffron text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 hover:border-devotional-saffron'
              }`}
            >
              {category === 'all' ? 'All Pujas' : category}
            </button>
          ))}
        </div>

        {/* Pujas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredPujas.map((puja) => (
            <PujaCard key={puja.id} puja={puja} onClick={handlePujaClick} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="card bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-700 border-2 border-devotional-gold">
          <div className="p-12 text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Many pandits offer custom puja services. Search for pandits in your area and discuss your specific requirements.
            </p>
            <button
              onClick={() => navigate('/search')}
              className="btn-primary text-lg"
            >
              Find Pandits for Custom Puja
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <div className="text-5xl mb-3">🪔</div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
              Traditional Rituals
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              All pujas performed according to Vedic traditions and scriptures
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl mb-3">📿</div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
              Experienced Pandits
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Connect with verified and experienced pandits in your area
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl mb-3">🙏</div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
              Complete Guidance
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get complete samagri lists and guidance for each puja
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PujaList;
