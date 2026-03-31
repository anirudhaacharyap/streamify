import React from 'react';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50 rounded-lg shadow-inner">
      <div className="text-gray-400 mb-4">
        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      </div>
      <h3 className="text-xl font-medium text-gray-800 mb-2">No movies found</h3>
      <p className="text-gray-500 max-w-md mx-auto">Try adjusting your search criteria or selecting a different genre to find what you're looking for.</p>
    </div>
  );
};

export default EmptyState;
