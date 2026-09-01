import React from 'react';
import { Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

const PujaCard = ({ puja, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-200/80 dark:border-gray-800 flex flex-col h-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden"
      onClick={() => onClick && onClick(puja)}
    >
      {/* Full-bleed Authentic Ritual Image Header */}
      <div className="h-44 sm:h-48 relative overflow-hidden bg-amber-100 dark:bg-gray-800">
        <img
          src={puja.image}
          alt={puja.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Category & Icon Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-black/50 text-white backdrop-blur-md border border-white/20 shadow-sm flex items-center gap-1">
            <span>{puja.icon}</span> {puja.category}
          </span>
        </div>

        {puja.startingPrice && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-gray-950 shadow-md">
              From ₹{puja.startingPrice.toLocaleString()}
            </span>
          </div>
        )}

        {/* Bottom Title on Image */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="font-display text-lg font-bold tracking-tight text-white drop-shadow-md group-hover:text-amber-300 transition-colors">
            {puja.name}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed font-body">
          {puja.description}
        </p>

        {/* Benefits bullets if present */}
        {puja.benefits && puja.benefits.length > 0 && (
          <div className="space-y-1 py-1 border-t border-orange-100 dark:border-gray-800">
            {puja.benefits.slice(0, 2).map((b, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                <span className="text-devotional-saffron text-xs">✓</span>
                <span className="truncate">{b}</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer Meta & Action */}
        <div className="pt-2 border-t border-orange-100 dark:border-gray-800 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400 font-medium">
            <Clock className="w-3.5 h-3.5 text-devotional-saffron" />
            {puja.duration}
          </span>
          <span className="font-bold text-devotional-saffron group-hover:text-devotional-sacred inline-flex items-center gap-1 transition-colors">
            Book Puja <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default PujaCard;
