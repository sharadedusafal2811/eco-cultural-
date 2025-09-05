import React from 'react';
import { Palette } from 'lucide-react';

const Gallery: React.FC = () => {
  const galleryItems = [
    {
      id: 1,
      title: "Waterfalls of Jharkhand",
      images: [
        "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg",
        "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg",
        "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg",
        "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg"
      ]
    },
    {
      id: 2,
      title: "Cultural Festivals",
      images: [
        "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg",
        "https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg",
        "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
        "https://images.pexels.com/photos/2788871/pexels-photo-2788871.jpeg"
      ]
    },
    {
      id: 3,
      title: "Wildlife & Nature",
      images: [
        "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
        "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg",
        "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg",
        "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            <Palette className="inline mr-3 h-10 w-10 text-blue-600" />
            Photo Gallery
          </h1>
          <p className="text-xl text-gray-600">
            Explore the visual beauty of Jharkhand through our curated collection
          </p>
        </div>

        {/* Gallery Sections */}
        {galleryItems.map((section) => (
          <div key={section.id} className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{section.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {section.images.map((image, index) => (
                <div key={index} className="relative group cursor-pointer overflow-hidden rounded-lg">
                  <img 
                    src={image} 
                    alt={`${section.title} ${index + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-sm font-medium">View Image</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;