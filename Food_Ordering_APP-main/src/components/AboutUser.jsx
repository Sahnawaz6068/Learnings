import React from 'react'

function AboutUser(prop) {
  return (<div className="bg-gray-200 p-4 mb-4 rounded-md max-w-sm flex items-center shadow-sm hover:shadow-md transition-shadow">
    <div className="mr-4">
      <h1 className="text-lg font-semibold">Name:{prop.name}</h1>
      <h3>Location: Patna</h3>
      <h3>
        Twitter: <span className="text-blue-600">@sahnawaz_7</span>
      </h3>
    </div>
    <img
      className="h-16 w-16 rounded-full object-cover"
      src="https://avatars.githubusercontent.com/u/144252639?v=4"
      alt="Sahnawaz"
    />
  </div>
  )
}

export default AboutUser