import React from 'react';

const GalleryPage: React.FC = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Gallery</h1>
        <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-700">Placeholder: Photo and video galleries showcasing campus life, events, facilities, and achievements will be displayed here.</p>
            <p className="text-gray-700 mt-4">Placeholder: Consider using a grid layout for images and integrating a lightbox feature.</p>
            {/* Example Grid - will be dynamic later */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                <img src="https://via.placeholder.com/300x200?text=Image+1" alt="Gallery Image 1" className="rounded shadow hover:shadow-lg transition-shadow duration-300"/>
                <img src="https://via.placeholder.com/300x200?text=Image+2" alt="Gallery Image 2" className="rounded shadow hover:shadow-lg transition-shadow duration-300"/>
                <img src="https://via.placeholder.com/300x200?text=Image+3" alt="Gallery Image 3" className="rounded shadow hover:shadow-lg transition-shadow duration-300"/>
                <img src="https://via.placeholder.com/300x200?text=Image+4" alt="Gallery Image 4" className="rounded shadow hover:shadow-lg transition-shadow duration-300"/>
            </div>
        </div>
    </div>
  );
};

export default GalleryPage; 