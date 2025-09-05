import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Event } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, MapPin, Plus, Edit, Trash2, User } from 'lucide-react';

const Events: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      let query = supabase
        .from('events')
        .select(`
          *,
          profiles (
            full_name
          )
        `)
        .eq('status', 'approved')
        .order('event_date', { ascending: true });

      if (filter !== 'all') {
        query = query.eq('category', filter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  const deleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;
      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const categoryColors = {
    'eco-park': 'bg-green-100 text-green-800',
    'cultural': 'bg-orange-100 text-orange-800',
    'gallery': 'bg-blue-100 text-blue-800',
    'music': 'bg-purple-100 text-purple-800',
    'food': 'bg-red-100 text-red-800',
    'sports': 'bg-blue-100 text-blue-800',
    'business': 'bg-gray-100 text-gray-800',
    'education': 'bg-cyan-100 text-cyan-800'
  };

  const categoryLabels = {
    'eco-park': 'Eco Park',
    'cultural': 'Cultural',
    'gallery': 'Gallery',
    'music': 'Music',
    'food': 'Food & Drink',
    'sports': 'Sports',
    'business': 'Business',
    'education': 'Education'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">All Events</h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover amazing events happening across Jharkhand
          </p>
          
          {user && (
            <Link 
              to="/add-event"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add New Event
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-green-600 text-white' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Events
          </button>
          {Object.entries(categoryLabels).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === value 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-500 mb-2">No events found</h3>
            <p className="text-gray-400">
              {filter === 'all' ? 'Be the first to add an event!' : `No ${categoryLabels[filter as keyof typeof categoryLabels]} events yet.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  {event.image_url ? (
                    <img 
                      src={event.image_url} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                      <Calendar className="h-16 w-16 text-white opacity-50" />
                    </div>
                  )}
                  
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      categoryColors[event.category as keyof typeof categoryColors]
                    }`}>
                      {categoryLabels[event.category as keyof typeof categoryLabels]}
                    </span>
                  </div>

                  {user?.id === event.created_by && (
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button
                        onClick={() => deleteEvent(event.id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                  
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(event.event_date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.venue ? `${event.venue}, ${event.city}` : event.city}
                    </div>
                    {event.is_free ? (
                      <div className="flex items-center text-green-600">
                        <span className="text-xs font-semibold bg-green-100 px-2 py-1 rounded">FREE</span>
                      </div>
                    ) : event.ticket_price && (
                      <div className="flex items-center text-orange-600">
                        <span className="text-xs font-semibold">₹{event.ticket_price}</span>
                      </div>
                    )}
                    {event.profiles && (
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2" />
                        By {event.profiles.full_name}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;