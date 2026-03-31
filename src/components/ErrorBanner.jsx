import React from 'react';

const ErrorBanner = () => {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 shadow-sm rounded-md" role="alert">
      <div className="flex items-center">
        <svg className="stroke-current h-6 w-6 text-red-500 mr-4" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className="font-bold">Error</p>
          <p className="text-sm">Failed to fetch movies. Please try again.</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorBanner;
