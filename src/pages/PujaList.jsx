import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLivePujas } from '../services/dataService';
import PujaCard from '../components/puja/PujaCard';

const PujaList = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [pujas, setPujas] = useState(getLivePujas());

  useEffect(() => {
    const handleSync = () => {
      setPujas(getLivePujas());
    };
    window.addEventListener('pujari_data_updated', handleSync);
    return () => window.removeEventListener('pujari_data_updated', handleSync);
  }, []);

  const categories = ['all', ...new Set(pujas.map(p => p.category))];

  const filteredPujas = selectedCategory === 'all' 
    ? pujas 
    : pujas.filter(p => p.category === selectedCategory);

  const handlePujaClick = (puja) => {
    navigate('/search', { state: { pujaType: puja.id, pujaName: puja.name } });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🕉️</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            All Sacred Vedic Pujas
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore authentic Hindu ceremonies, Hawans and Dosha Nivaran rituals updated live
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all cursor-pointer ${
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
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
              Our Vedic scholars can design custom pujas and rituals according to your family traditions and specific astrological charts.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="btn-primary cursor-pointer"
            >
              Request Custom Puja Consultation
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PujaList;
