import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center px-6">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-300">404</h1>
        </div>
        
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="space-y-4">
          <Link 
            to="/" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300"
          >
            Go Back Home
          </Link>
          
          <div className="mt-4">
            <button 
              onClick={() => window.history.back()} 
              className="text-blue-600 hover:text-blue-800 font-medium underline"
            >
              Go Back to Previous Page
            </button>
          </div>
        </div>

        <div className="mt-12">
          <div className="text-gray-400">
            <svg 
              className="mx-auto h-24 w-24 mb-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1} 
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467-.881-6.08-2.33M15.75 17.25L12 21l-3.75-3.75M12 3v9.75M20.25 12H3.75"
              />
            </svg>
            <p className="text-sm">Lost in cyberspace?</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;