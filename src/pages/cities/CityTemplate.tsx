import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Clock, Star, Camera } from 'lucide-react';

const CityTemplate: React.FC = () => {
  const { cityName } = useParams<{ cityName: string }>();
  
  const cityData: { [key: string]: any } = {
    ranchi: {
      name: "Ranchi",
      description: "The capital city of Jharkhand, known as the 'City of Waterfalls'",
      image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg",
      attractions: [
        {
          name: "Rock Garden",
          description: "Beautiful rock formations and landscaped gardens",
          image: "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg"
        },
        {
          name: "Hundru Falls",
          description: "Spectacular waterfall, 320 feet high",
          image: "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg"
        },
        {
          name: "Tagore Hill",
          description: "Historic hill with panoramic city views",
          image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg"
        }
      ]
    },
    dhanbad: {
      name: "Dhanbad",
      description: "The coal capital of India with rich industrial heritage",
      image: "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg",
      attractions: [
        {
          name: "Maithon Dam",
          description: "One of the most beautiful dams in Jharkhand",
          image: "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg"
        },
        {
          name: "Parasnath Hill",
          description: "Highest peak in Jharkhand, sacred Jain pilgrimage site",
          image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg"
        }
      ]
    },
    jamshedpur: {
      name: "Jamshedpur",
      description: "The steel city of India, known for its planned infrastructure",
      image: "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg",
      attractions: [
        {
          name: "Jubilee Park",
          description: "Largest park in the city with a beautiful lake",
          image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg"
        },
        {
          name: "Dalma Wildlife Sanctuary",
          description: "Home to elephants and diverse wildlife",
          image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg"
        }
      ]
    }
  };

  const city = cityData[cityName?.toLowerCase() || ''] || {
    name: cityName,
    description: "Discover the beauty and culture of this amazing city",
    image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg",
    attractions: []
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-96 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${city.image}')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{city.name}</h1>
            <p className="text-xl md:text-2xl opacity-90">{city.description}</p>
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Top Attractions in {city.name}
          </h2>

          {city.attractions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {city.attractions.map((attraction: any, index: number) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={attraction.image} 
                      alt={attraction.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{attraction.name}</h3>
                    <p className="text-gray-600 mb-4">{attraction.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 text-gray-600">4.5</span>
                      </div>
                      <button className="text-green-600 hover:text-green-700 font-medium">
                        Learn More →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MapPin className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-500 mb-2">Coming Soon</h3>
              <p className="text-gray-400">Attraction information for {city.name} will be added soon.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CityTemplate;