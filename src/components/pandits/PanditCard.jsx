import React from 'react';
import { useNavigate } from 'react-router-dom';

const PanditCard = ({ pandit }) => {
  const navigate = useNavigate();

  const getMinPrice = () => Math.min(...pandit.services.map(s => s.price));

  return (
    <div className="card-devotional group cursor-pointer overflow-hidden" onClick={() => navigate(`/pandit/${pandit.id}`)}>
      {pandit.coverImage && (
        <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url(${pandit.coverImage})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          {pandit.onlineAvailable && (
            <span className="absolute top-2 right-2 badge-saffron text-xs">📹 Online</span>
          )}
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3 -mt-10 relative">
          <img
            src={pandit.profileImage}
            alt={pandit.name}
            className="w-16 h-16 rounded-full border-4 border-devotional-gold object-cover shadow-lg"
          />
          {pandit.verified && (
            <span className="badge bg-green-100 text-green-700 text-xs mt-10">✓ Verified</span>
          )}
        </div>

        <h3 className="font-display text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">
          {pandit.name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-1">{pandit.tagline}</p>

        <div className="flex items-center space-x-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(pandit.rating) ? 'text-yellow-400 text-sm' : 'text-gray-300 text-sm'}>⭐</span>
            ))}
          </div>
          <span className="text-sm font-semibold">{pandit.rating}</span>
          <span className="text-xs text-gray-500">({pandit.reviews})</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3 text-xs text-gray-600 dark:text-gray-400">
          <span>📍 {pandit.location.city}</span>
          <span>🕉️ {pandit.experience} yrs exp</span>
          <span>📿 {pandit.totalPujas}+ pujas</span>
          <span>⚡ {pandit.responseTime}</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {pandit.specialization.slice(0, 2).map((spec, idx) => (
            <span key={idx} className="text-xs px-2 py-0.5 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-200 rounded-full">
              {spec}
            </span>
          ))}
          {pandit.specialization.length > 2 && (
            <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-full">
              +{pandit.specialization.length - 2}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-gradient">₹{getMinPrice()}</p>
          </div>
          <button className="btn-primary text-sm px-4 py-2 group-hover:scale-105 transition-transform" onClick={(e) => { e.stopPropagation(); navigate(`/pandit/${pandit.id}`); }}>
            View Profile →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PanditCard;
