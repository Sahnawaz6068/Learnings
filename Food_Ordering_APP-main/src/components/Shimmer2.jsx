import React from 'react'

function Shimmer2() {
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg mt-10 animate-pulse">
          <div className="text-center mb-6">
            <div className="h-10 w-32 bg-gray-300 mx-auto rounded-md mb-2"></div>
            <div className="h-6 w-48 bg-gray-200 mx-auto rounded-md"></div>
          </div>
          <ul className="space-y-4">
            {[...Array(5)].map((_, index) => (
              <li key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div className="h-4 w-32 bg-gray-300 rounded"></div>
              </li>
            ))}
          </ul>
        </div>
      );
}

export default Shimmer2