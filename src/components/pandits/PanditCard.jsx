import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Star, MapPin, Award, ArrowRight } from 'lucide-react';

const PanditCard = ({ pandit }) => {
  const navigate = useNavigate();

  const getMinPrice = () => {
    if (pandit.services && pandit.services.length > 0) {
      return Math.min(...pandit.services.map(s => s.price));
    }
    return pandit.startingPrice || 1100;
  };

  return (
    <div 
      className="card group cursor-pointer overflow-hidden border border-orange-200/90 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 rounded-3xl bg-white dark:bg-gray-900 flex flex-col justify-between hover:-translate-y-1"
      onClick={() => navigate(`/pandits/${pandit.id}`)}
    >
      <div>
        {pandit.coverImage ? (
          <div className="h-32 bg-cover bg-center relative" style={{ backgroundImage: `url(${pandit.coverImage})` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            {pandit.onlineAvailable && (
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/90 text-white backdrop-blur-md shadow-md">
                📹 Live E-Puja
              </span>
            )}
          </div>
        ) : (
          <div className="h-24 bg-gradient-to-r from-orange-400 via-amber-500 to-devotional-saffron relative" />
        )}

        <div className="p-6 pt-0">
          <div className="flex items-start justify-between mb-4 -mt-10 relative">
            <img
              src={pandit.photo || pandit.profileImage}
              alt={pandit.name}
              className="w-20 h-20 rounded-2xl border-4 border-white dark:border-gray-900 object-cover shadow-xl"
            />
            {pandit.verified !== false && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-emerald-800 shadow-xs mt-11">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Gurukul Verified
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-devotional-saffron transition-colors">
            {pandit.name}
          </h3>
          <p className="text-xs sm:text-sm text-devotional-sacred dark:text-amber-400 font-bold mb-3 line-clamp-1">
            {pandit.title || pandit.tagline}
          </p>

          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm sm:text-base">
              <Star className="w-4 h-4 fill-amber-500" />
              <span>{pandit.rating}</span>
            </div>
            <span className="text-xs text-gray-400">({pandit.reviewsCount || pandit.reviews || 0} devotee reviews)</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-4 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-devotional-saffron shrink-0" />
              <span className="truncate">{pandit.location?.city || pandit.city}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{pandit.experience} yrs exp</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-2">
            {(pandit.specialization || pandit.languages || []).slice(0, 3).map((spec, idx) => (
              <span key={idx} className="text-xs font-bold px-2.5 py-1 bg-orange-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-orange-200/60 dark:border-gray-700 rounded-xl">
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 pt-0">
        <div className="flex items-center justify-between pt-4 border-t border-orange-100 dark:border-gray-800">
          <div>
            <p className="text-[11px] uppercase font-bold text-gray-400">Dakshina from</p>
            <p className="text-2xl font-extrabold text-devotional-saffron">₹{getMinPrice().toLocaleString()}</p>
          </div>
          <button 
            className="btn-primary text-xs sm:text-sm px-5 py-2.5 rounded-2xl cursor-pointer"
            onClick={(e) => { e.stopPropagation(); navigate(`/pandits/${pandit.id}`); }}
          >
            <span>Book Pandit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PanditCard;
