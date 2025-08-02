import React from 'react';

function Shimmer() {
  return (
    <div className="h-full w-full flex flex-wrap justify-center items-center gap-4 overflow-y-auto p-4 scrollbar-hide">
      <div className="mx-auto max-w-[1200px] flex flex-wrap justify-center gap-6">
        {Array(8).fill("").map((_, index) => (
          <div
            key={index}
            className="w-72 h-64 bg-gray-100 animate-pulse rounded-xl shadow-md"
          >
            <div className="h-36 bg-gray-300 rounded-t-xl" />
            <div className="p-4">
              <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-300 rounded w-1/2 mb-2" />
              <div className="h-3 bg-gray-300 rounded w-1/3" />
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shimmer;
