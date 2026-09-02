import React from 'react';
import { Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

const PujaCard = ({ puja, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-200/90 dark:border-gray-800 flex flex-col h-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden hover:-translate-y-1"
      onClick={() => onClick && onClick(puja)}
    >
      {/* Full-bleed Authentic Ritual Image Header */}
      <div className="h-48 sm:h-52 relative overflow-hidden bg-amber-100 dark:bg-gray-800">
        <img
          src={puja.image}
          alt={puja.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        
        {/* Category & Icon Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-black/60 text-white backdrop-blur-md border border-white/20 shadow-md flex items-center gap-1.5">
            <span>{puja.icon}</span> {puja.category}
          </span>
        </div>

        {puja.startingPrice && (
          <div className="absolute top-3.5 right-3.5">
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-gray-950 shadow-md">
              From ₹{puja.startingPrice.toLocaleString()}
            </span>
          </div>
        )}

        {/* Bottom Title on Image */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
          <h3 className="font-display text-xl font-bold tracking-tight text-white drop-shadow-md group-hover:text-amber-300 transition-colors leading-snug">
            {puja.name}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed font-body">
          {puja.description}
        </p>

        {/* Benefits bullets if present */}
        {puja.benefits && puja.benefits.length > 0 && (
          <div className="space-y-1.5 py-1.5 border-t border-orange-100 dark:border-gray-800">
            {puja.benefits.slice(0, 2).map((b, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
                <span className="text-devotional-saffron font-bold">✓</span>
                <span className="truncate">{b}</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer Meta & Action */}
        <div className="pt-3 border-t border-orange-100 dark:border-gray-800 flex items-center justify-between text-xs sm:text-sm">
          <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 font-semibold">
            <Clock className="w-4 h-4 text-devotional-saffron" />
            {puja.duration}
          </span>
          <span className="font-bold text-devotional-saffron group-hover:text-devotional-sacred inline-flex items-center gap-1.5 transition-colors">
            Book Puja <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default PujaCard;
