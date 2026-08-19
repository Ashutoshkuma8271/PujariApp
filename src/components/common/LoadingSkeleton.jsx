import React from 'react';

export const PanditCardSkeleton = () => {
  return (
    <div className="card">
      <div className="p-6 space-y-4">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 rounded-full skeleton"></div>
          <div className="flex-1 space-y-2">
            <div className="h-5 w-32 skeleton"></div>
            <div className="h-4 w-24 skeleton"></div>
          </div>
        </div>
        <div className="h-4 w-full skeleton"></div>
        <div className="h-4 w-3/4 skeleton"></div>
        <div className="flex space-x-2">
          <div className="h-6 w-16 rounded-full skeleton"></div>
          <div className="h-6 w-16 rounded-full skeleton"></div>
        </div>
      </div>
    </div>
  );
};

export const PujaCardSkeleton = () => {
  return (
    <div className="card">
      <div className="p-6 space-y-4 text-center">
        <div className="w-16 h-16 mx-auto skeleton rounded-full"></div>
        <div className="h-5 w-32 mx-auto skeleton"></div>
        <div className="h-4 w-full skeleton"></div>
        <div className="h-4 w-24 mx-auto skeleton"></div>
      </div>
    </div>
  );
};

export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="space-y-3">
      {[...Array(rows)].map((_, rowIdx) => (
        <div key={rowIdx} className="flex space-x-4">
          {[...Array(columns)].map((_, colIdx) => (
            <div key={colIdx} className="h-12 flex-1 skeleton"></div>
          ))}
        </div>
      ))}
    </div>
  );
};

const LoadingSkeleton = ({ type = 'pandit', count = 3 }) => {
  const SkeletonComponent = type === 'puja' ? PujaCardSkeleton : PanditCardSkeleton;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(count)].map((_, idx) => (
        <SkeletonComponent key={idx} />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
