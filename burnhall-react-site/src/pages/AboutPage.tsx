import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">About Us</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
          <p className="text-gray-700">Placeholder: Detailed information about the college's history, mission, vision, and values will go here.</p>
          <p className="text-gray-700 mt-4">Placeholder: Include sections about leadership, faculty, and accreditations.</p>
      </div>
    </div>
  );
};

export default AboutPage; 