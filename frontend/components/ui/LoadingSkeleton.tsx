import React from 'react';

export const TableLoadingSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="w-full animate-pulse-subtle">
      <div className="h-12 bg-gray-200 rounded-t-xl mb-2" />
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="h-16 bg-white border-b border-gray-100 flex items-center px-4 gap-4">
          <div className="w-8 h-8 rounded-full bg-gray-200" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-3 bg-gray-100 rounded w-1/4" />
          </div>
          <div className="h-4 bg-gray-200 rounded w-1/6" />
          <div className="h-4 bg-gray-200 rounded w-1/6" />
          <div className="h-8 bg-gray-200 rounded w-20" />
        </div>
      ))}
    </div>
  );
};

export const FormLoadingSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 animate-pulse-subtle space-y-6 border border-gray-100">
      <div className="h-8 bg-gray-200 rounded w-1/4 mb-4" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-1/3" />
            <div className="h-10 bg-gray-100 rounded-xl w-full" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableLoadingSkeleton;
