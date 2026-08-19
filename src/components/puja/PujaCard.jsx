import React from 'react';

const PujaCard = ({ puja, onClick }) => {
  return (
    <div 
      className="card group cursor-pointer hover:scale-105 transition-transform duration-300 overflow-hidden"
      onClick={() => onClick && onClick(puja)}
    >
      {puja.image && (
        <div
          className="h-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${puja.image})` }}
        />
      )}
      <div className="p-6 text-center">
        <div className="text-6xl mb-4 animate-float">{puja.icon}</div>
        <h3 className="font-display text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          {puja.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {puja.description}
        </p>
        <div className="flex items-center justify-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center">
            <span className="mr-1">⏱️</span>
            {puja.duration}
          </span>
          <span className="badge-saffron">{puja.category}</span>
        </div>
      </div>
    </div>
  );
};

export default PujaCard;
