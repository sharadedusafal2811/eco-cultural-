import React from 'react';
import { Mountain, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold">Jharkhand Tourism</span>
            </div>
            <p className="text-gray-300 mb-4">
              Discover the natural beauty and rich cultural heritage of Jharkhand. 
              Explore eco-parks, attend cultural festivals, and immerse yourself in the traditions of this beautiful state.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/events" className="text-gray-300 hover:text-green-400 transition-colors">Events</a></li>
              <li><a href="/gallery" className="text-gray-300 hover:text-green-400 transition-colors">Gallery</a></li>
              <li><a href="/cities/ranchi" className="text-gray-300 hover:text-green-400 transition-colors">Ranchi</a></li>
              <li><a href="/cities/dhanbad" className="text-gray-300 hover:text-green-400 transition-colors">Dhanbad</a></li>
              <li><a href="/cities/jamshedpur" className="text-gray-300 hover:text-green-400 transition-colors">Jamshedpur</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">info@jharkhandt ourism.gov.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">+91 651 2446000</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">Ranchi, Jharkhand</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 Jharkhand Tourism. All rights reserved. | Promoting sustainable tourism and cultural heritage.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;