import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, LogOut, Plus, User, Home, Calendar, Camera, Mountain, Settings, BarChart3 } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, signOut, profile } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-green-700 font-bold text-xl">
            <Mountain className="h-8 w-8" />
            <span>Jharkhand Tourism</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors">
                <MapPin className="h-4 w-4" />
                <span>Cities</span>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="py-2">
                  <Link to="/cities/ranchi" className="block px-4 py-2 text-gray-700 hover:bg-green-50">Ranchi</Link>
                  <Link to="/cities/dhanbad" className="block px-4 py-2 text-gray-700 hover:bg-green-50">Dhanbad</Link>
                  <Link to="/cities/jamshedpur" className="block px-4 py-2 text-gray-700 hover:bg-green-50">Jamshedpur</Link>
                </div>
              </div>
            </div>

            <Link to="/events" className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors">
              <Calendar className="h-4 w-4" />
              <span>Events</span>
            </Link>
            
            <Link to="/gallery" className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors">
              <Camera className="h-4 w-4" />
              <span>Gallery</span>
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link 
                  to="/add-event"
                  className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Event</span>
                </Link>
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors">
                    <User className="h-5 w-5" />
                  </button>
                  <span className="hidden md:block">{profile?.full_name || 'User'}</span>
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="py-2">
                      <Link 
                        to="/dashboard"
                        className="flex items-center space-x-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-green-50"
                      >
                        <BarChart3 className="h-4 w-4" />
                        <span>My Dashboard</span>
                      </Link>
                      {profile?.role === 'admin' && (
                        <Link 
                          to="/admin"
                          className="flex items-center space-x-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-blue-50"
                        >
                          <Settings className="h-4 w-4" />
                          <span>Admin Panel</span>
                        </Link>
                      )}
                      <hr className="my-2" />
                      <button 
                        onClick={handleSignOut}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-green-600 transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
