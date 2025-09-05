import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Event } from '../lib/supabase';
import { Calendar, MapPin, Users, ArrowRight, TreePine, Palette, Music } from 'lucide-react';

const Home: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentEvents();
  }, []);

  const fetchRecentEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const ecoParks = [
    {
      id: 1,
      name: "Betla National Park",
      location: "Palamu",
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
      description: "Famous for tigers and diverse wildlife"
    },
    {
      id: 2,
      name: "Hazaribagh Wildlife Sanctuary",
      location: "Hazaribagh",
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
      description: "Rich biodiversity and scenic landscapes"
    },
    {
      id: 3,
      name: "Palamau Tiger Reserve",
      location: "Palamau",
      image: "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
      description: "One of India's oldest tiger reserves"
    }
  ];

  const galleryImages = [
    "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg",
    "https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg",
    "https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg",
    "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Discover <span className="text-green-400">Jharkhand</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Explore pristine eco-parks, vibrant cultural festivals, and rich heritage sites
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/events" 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors flex items-center justify-center"
              >
                Explore Events <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/cities/ranchi" 
                className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                Visit Cities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Eco Parks Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              <TreePine className="inline mr-3 h-10 w-10 text-green-600" />
              Eco Parks
            </h2>
            <p className="text-xl text-gray-600">
              Experience the untouched natural beauty of Jharkhand's wildlife sanctuaries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ecoParks.map((park) => (
              <div key={park.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={park.image} 
                    alt={park.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                    {park.location}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{park.name}</h3>
                  <p className="text-gray-600 mb-4">{park.description}</p>
                  <button className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Events Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              <Music className="inline mr-3 h-10 w-10 text-orange-600" />
              Cultural Events
            </h2>
            <p className="text-xl text-gray-600">
              Join us in celebrating the rich cultural traditions and festivals
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.slice(0, 6).map((event) => (
                <div key={event.id} className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48 bg-gradient-to-r from-orange-400 to-red-400">
                    {event.image_url && (
                      <img 
                        src={event.image_url} 
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm capitalize">
                      {event.category.replace('-', ' ')}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">{event.description}</p>
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(event.event_date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <MapPin className="h-4 w-4 mr-1" />
                      {event.city}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link 
              to="/events"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-colors inline-flex items-center"
            >
              View All Events <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              <Palette className="inline mr-3 h-10 w-10 text-blue-600" />
              Gallery
            </h2>
            <p className="text-xl text-gray-600">
              Capture the essence of Jharkhand through our curated photo collection
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg group cursor-pointer">
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link 
              to="/gallery"
              className="text-blue-600 font-semibold hover:text-blue-700 transition-colors inline-flex items-center"
            >
              View Full Gallery <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-green-100">Eco Parks & Sanctuaries</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <p className="text-green-100">Cultural Events Annually</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <p className="text-green-100">Happy Visitors</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;