import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Event } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Heart,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Star,
  Users,
  TrendingUp
} from 'lucide-react';

interface UserStats {
  totalEvents: number;
  approvedEvents: number;
  pendingEvents: number;
  totalViews: number;
  favoriteEvents: number;
}

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [favoriteEvents, setFavoriteEvents] = useState<Event[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalEvents: 0,
    approvedEvents: 0,
    pendingEvents: 0,
    totalViews: 0,
    favoriteEvents: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'my-events' | 'favorites'>('my-events');

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      // Fetch user's events
      const { data: userEvents, error: eventsError } = await supabase
        .from('events')
        .select('*')
        .eq('created_by', user?.id)
        .order('created_at', { ascending: false });

      if (eventsError) throw eventsError;
      setEvents(userEvents || []);

      // Fetch user's favorite events
      const { data: favorites, error: favoritesError } = await supabase
        .from('user_favorites')
        .select(`
          *,
          events (
            *,
            profiles (
              full_name
            )
          )
        `)
        .eq('user_id', user?.id);

      if (favoritesError) throw favoritesError;
      setFavoriteEvents(favorites?.map(f => f.events).filter(Boolean) || []);

      // Calculate stats
      const totalViews = userEvents?.reduce((sum, event) => sum + (event.view_count || 0), 0) || 0;
      const approvedEvents = userEvents?.filter(event => event.status === 'approved').length || 0;
      const pendingEvents = userEvents?.filter(event => event.status === 'pending').length || 0;

      setStats({
        totalEvents: userEvents?.length || 0,
        approvedEvents,
        pendingEvents,
        totalViews,
        favoriteEvents: favorites?.length || 0
      });

    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) throw error;
      fetchUserData();
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const removeFavorite = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user?.id)
        .eq('event_id', eventId);

      if (error) throw error;
      fetchUserData();
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Dashboard</h1>
          <p className="text-gray-600">Manage your events and track your activity</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">My Events</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalEvents}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600">{stats.approvedEvents}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingEvents}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Views</p>
                <p className="text-2xl font-bold text-purple-600">{stats.totalViews}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Favorites</p>
                <p className="text-2xl font-bold text-red-600">{stats.favoriteEvents}</p>
              </div>
              <Heart className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mb-8">
          <Link 
            to="/add-event"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
          >
            <Plus className="mr-2 h-5 w-5" />
            Create New Event
          </Link>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('my-events')}
                className={`px-6 py-4 text-sm font-medium ${
                  activeTab === 'my-events'
                    ? 'border-b-2 border-green-500 text-green-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                My Events ({stats.totalEvents})
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-6 py-4 text-sm font-medium ${
                  activeTab === 'favorites'
                    ? 'border-b-2 border-green-500 text-green-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Favorite Events ({stats.favoriteEvents})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'my-events' ? (
              <div className="space-y-6">
                {events.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-500 mb-2">No events created yet</h3>
                    <p className="text-gray-400 mb-6">Start by creating your first event to share with the community</p>
                    <Link 
                      to="/add-event"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                    >
                      <Plus className="mr-2 h-5 w-5" />
                      Create Your First Event
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {events.map((event) => (
                      <div key={event.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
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
                          
                          <div className="absolute top-4 left-4 flex space-x-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(event.status || 'pending')}`}>
                              {getStatusIcon(event.status || 'pending')}
                              <span className="ml-1 capitalize">{event.status || 'pending'}</span>
                            </span>
                            {event.is_featured && (
                              <span className="bg-yellow-500 text-white px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center">
                                <Star className="h-3 w-3 mr-1 fill-current" />
                                Featured
                              </span>
                            )}
                          </div>

                          <div className="absolute top-4 right-4 flex space-x-2">
                            <button
                              onClick={() => deleteEvent(event.id)}
                              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                          <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                          
                          <div className="space-y-2 text-sm text-gray-500 mb-4">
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
                            <div className="flex items-center">
                              <Eye className="h-4 w-4 mr-2" />
                              {event.view_count || 0} views
                            </div>
                          </div>

                          {event.status === 'pending' && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                              <p className="text-yellow-800 text-sm">
                                <Clock className="h-4 w-4 inline mr-1" />
                                Your event is under review and will be published once approved.
                              </p>
                            </div>
                          )}

                          {event.status === 'rejected' && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                              <p className="text-red-800 text-sm">
                                <XCircle className="h-4 w-4 inline mr-1" />
                                This event was not approved. Please contact support for details.
                              </p>
                            </div>
                          )}

                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              {event.is_free ? (
                                <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">FREE</span>
                              ) : (
                                <span className="text-xs font-semibold bg-orange-100 text-orange-800 px-2 py-1 rounded">
                                  ₹{event.ticket_price}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex space-x-2">
                              {event.status === 'pending' && (
                                <button className="text-blue-600 hover:text-blue-700 p-1 rounded">
                                  <Edit className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {favoriteEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-500 mb-2">No favorite events yet</h3>
                    <p className="text-gray-400 mb-6">Explore events and add them to your favorites</p>
                    <Link 
                      to="/events"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      Browse Events
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {favoriteEvents.map((event) => (
                      <div key={event.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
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
                          
                          <div className="absolute top-4 right-4">
                            <button
                              onClick={() => removeFavorite(event.id)}
                              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
                            >
                              <Heart className="h-4 w-4 fill-current" />
                            </button>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                          <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                          
                          <div className="space-y-2 text-sm text-gray-500 mb-4">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              {new Date(event.event_date).toLocaleDateString('en-IN')}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-2" />
                              {event.city}
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              By {event.profiles?.full_name || event.organizer}
                            </div>
                          </div>

                          <div className="flex justify-between items-center">
                            {event.is_free ? (
                              <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded">FREE</span>
                            ) : (
                              <span className="text-xs font-semibold bg-orange-100 text-orange-800 px-2 py-1 rounded">
                                ₹{event.ticket_price}
                              </span>
                            )}
                            
                            <Link 
                              to={`/events/${event.id}`}
                              className="text-green-600 hover:text-green-700 font-medium text-sm"
                            >
                              View Details →
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">Tips to Increase Event Visibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
            <ul className="space-y-2">
              <li>• Use high-quality, relevant images</li>
              <li>• Write detailed, engaging descriptions</li>
              <li>• Add comprehensive contact information</li>
            </ul>
            <ul className="space-y-2">
              <li>• Include relevant tags and keywords</li>
              <li>• Specify event facilities and amenities</li>
              <li>• Keep event information updated</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;