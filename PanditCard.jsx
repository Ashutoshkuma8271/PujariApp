import React from 'react';
import { useNavigate } from 'react-router-dom';
import { pujaTypes } from './mockData';

const PanditCard = ({ pandit }) => {
  const navigate = useNavigate();

  const getMinPrice = () => {
    const prices = pandit.services.map(s => s.price);
    return Math.min(...prices);
  };

  const handleViewProfile = () => {
    navigate(`/pandit/${pandit.id}`);
  };

  return (
    <div className="card-devotional group cursor-pointer" onClick={handleViewProfile}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <img
              src={pandit.profileImage}
              alt={pandit.name}
              className="w-16 h-16 rounded-full border-4 border-devotional-gold"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-display text-xl font-bold text-gray-800 dark:text-gray-100">
                  {pandit.name}
                </h3>
                {pandit.verified && (
                  <span className="text-green-500" title="Verified">✓</span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {pandit.experience} years experience
              </p>
            </div>
          </div>
          {pandit.onlineAvailable && (
            <span className="badge-saffron">
              📹 Online
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(pandit.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                ⭐
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {pandit.rating}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({pandit.reviews} reviews)
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className="mr-2">📍</span>
          <span>{pandit.location.city}, {pandit.location.state}</span>
        </div>

        {/* Languages */}
        <div className="flex flex-wrap gap-2 mb-4">
          {pandit.languages.map((lang, idx) => (
            <span key={idx} className="badge-gold">
              {lang}
            </span>
          ))}
        </div>

        {/* Specializations */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Specializes in:</p>
          <div className="flex flex-wrap gap-2">
            {pandit.specialization.slice(0, 3).map((spec, idx) => (
              <span key={idx} className="text-xs px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-200 rounded-full">
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Starting from</p>
            <p className="text-2xl font-bold text-gradient">₹{getMinPrice()}</p>
          </div>
          <button 
            className="btn-primary group-hover:scale-105 transition-transform"
            onClick={handleViewProfile}
          >
            View Profile →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PanditCard;
