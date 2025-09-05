import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  MapPin, 
  Type, 
  FileText, 
  Image, 
  Tag, 
  Clock,
  Users,
  DollarSign,
  Phone,
  Globe,
  Upload,
  Info,
  CheckCircle,
  AlertCircle,
  Star,
  Ticket,
  Building,
  Mail
} from 'lucide-react';

interface EventCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

const AddEvent: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    city: '',
    venue: '',
    address: '',
    eventDate: '',
    eventTime: '',
    endDate: '',
    endTime: '',
    imageUrl: '',
    ticketPrice: '',
    isFree: true,
    contactPhone: '',
    contactEmail: '',
    website: '',
    capacity: '',
    tags: '',
    organizer: '',
    eventType: 'public',
    ageRestriction: '',
    language: 'Hindi',
    dresscode: '',
    facilities: [] as string[],
    socialMedia: {
      facebook: '',
      instagram: '',
      twitter: ''
    }
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const cities = [
    'Ranchi', 'Dhanbad', 'Jamshedpur', 'Bokaro', 'Deoghar', 'Hazaribagh',
    'Giridih', 'Ramgarh', 'Medininagar', 'Chaibasa', 'Daltonganj', 'Phusro',
    'Gumla', 'Lohardaga', 'Simdega', 'Khunti', 'Saraikela', 'Dumka'
  ];

  const languages = ['Hindi', 'English', 'Bengali', 'Santali', 'Ho', 'Mundari', 'Kurukh'];
  
  const facilityOptions = [
    'Parking Available', 'Food & Beverages', 'Air Conditioning', 'Wheelchair Accessible',
    'Photography Allowed', 'Live Streaming', 'Security', 'Restrooms', 'WiFi Available',
    'Sound System', 'Stage/Platform', 'Seating Arrangement'
  ];

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('event_categories')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      
      if (name === 'facilities') {
        const facility = value;
        setFormData(prev => ({
          ...prev,
          facilities: checked 
            ? [...prev.facilities, facility]
            : prev.facilities.filter(f => f !== facility)
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: checked
        }));
      }
    } else if (name.startsWith('socialMedia.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        socialMedia: {
          ...prev.socialMedia,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const eventDateTime = `${formData.eventDate}T${formData.eventTime}:00`;
      const endDateTime = formData.endDate && formData.endTime 
        ? `${formData.endDate}T${formData.endTime}:00`
        : null;

      const { error } = await supabase
        .from('events')
        .insert({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          city: formData.city,
          event_date: eventDateTime,
          image_url: formData.imageUrl,
          created_by: user?.id,
          venue: formData.venue,
          address: formData.address,
          end_date: endDateTime,
          ticket_price: formData.isFree ? 0 : parseFloat(formData.ticketPrice) || 0,
          is_free: formData.isFree,
          contact_phone: formData.contactPhone,
          contact_email: formData.contactEmail,
          website: formData.website,
          capacity: formData.capacity ? parseInt(formData.capacity) : null,
          tags: formData.tags,
          organizer: formData.organizer,
          event_type: formData.eventType,
          age_restriction: formData.ageRestriction,
          language: formData.language,
          dresscode: formData.dresscode,
          facilities: formData.facilities.join(','),
          social_media: JSON.stringify(formData.socialMedia),
          status: 'pending' // All events start as pending for admin approval
        });

      if (error) throw error;

      // Show success message and redirect
      alert('Event submitted successfully! It will be reviewed by our team and published once approved.');
      navigate('/events');
    } catch (error: any) {
      setError(error.message || 'An error occurred while creating the event');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.title && formData.description && formData.category && formData.organizer;
      case 2:
        return formData.city && formData.venue && formData.address && formData.eventDate && formData.eventTime;
      case 3:
        return true; // Pricing is optional
      case 4:
        return true; // Additional details are optional
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">List Your Event</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Create an amazing event listing that attracts attendees. Fill in the details below and we'll help you reach the right audience in Jharkhand.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2 md:space-x-4">
            {[
              { step: 1, label: 'Basic Info' },
              { step: 2, label: 'Location & Time' },
              { step: 3, label: 'Pricing' },
              { step: 4, label: 'Additional Details' }
            ].map(({ step, label }) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                  currentStep >= step 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
                </div>
                <span className="hidden md:block ml-2 text-sm font-medium text-gray-600">{label}</span>
                {step < 4 && (
                  <div className={`w-8 md:w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-green-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 text-red-700 px-6 py-4 mx-8 mt-6 rounded">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2" />
                {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Tell us about your event</h2>
                  <p className="text-gray-600">Start with the basics - what's your event about?</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Title *
                    </label>
                    <div className="relative">
                      <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                        placeholder="Give your event a catchy, descriptive title"
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {formData.title.length}/100 characters
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                        Event Category *
                      </label>
                      <div className="relative">
                        <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          required
                        >
                          <option value="">Select a category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.slug}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="eventType" className="block text-sm font-semibold text-gray-700 mb-2">
                        Event Type *
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          required
                        >
                          <option value="public">Public Event</option>
                          <option value="private">Private Event</option>
                          <option value="corporate">Corporate Event</option>
                          <option value="community">Community Event</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="organizer" className="block text-sm font-semibold text-gray-700 mb-2">
                      Organizer Name *
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Organization or individual organizing this event"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Description *
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={8}
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                        placeholder="Describe your event in detail. What can attendees expect? What makes it special? Include agenda, speakers, activities, etc."
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {formData.description.length}/1000 characters - Be descriptive to attract more attendees
                    </p>
                  </div>

                  <div>
                    <label htmlFor="imageUrl" className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Banner Image *
                    </label>
                    <div className="relative">
                      <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="url"
                        id="imageUrl"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="https://example.com/event-banner.jpg"
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Use a high-quality horizontal image (recommended: 1200x600px)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Date & Location */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">When and where is your event?</h2>
                  <p className="text-gray-600">Help people find your event with precise timing and location details</p>
                </div>

                {/* Date & Time Section */}
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                    Event Schedule
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-semibold text-gray-700 mb-2">
                        Start Date *
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="eventTime" className="block text-sm font-semibold text-gray-700 mb-2">
                        Start Time *
                      </label>
                      <input
                        type="time"
                        id="eventTime"
                        name="eventTime"
                        value={formData.eventTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="endDate" className="block text-sm font-semibold text-gray-700 mb-2">
                        End Date
                      </label>
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        min={formData.eventDate}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="endTime" className="block text-sm font-semibold text-gray-700 mb-2">
                        End Time
                      </label>
                      <input
                        type="time"
                        id="endTime"
                        name="endTime"
                        value={formData.endTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Location Section */}
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-green-600" />
                    Event Location
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                        City *
                      </label>
                      <select
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select City</option>
                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="venue" className="block text-sm font-semibold text-gray-700 mb-2">
                        Venue Name *
                      </label>
                      <input
                        type="text"
                        id="venue"
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="e.g., Morabadi Ground, Cultural Center, Hotel Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
                      Complete Address *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                      placeholder="Full address with landmarks, pin code, and directions"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Pricing & Tickets */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Pricing & Tickets</h2>
                  <p className="text-gray-600">Set up your event pricing and capacity</p>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Ticket className="h-5 w-5 mr-2 text-yellow-600" />
                    Ticket Information
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="isFree"
                          checked={formData.isFree}
                          onChange={handleChange}
                          className="mr-3 h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <span className="text-lg font-medium text-gray-700">This is a free event</span>
                      </label>
                    </div>

                    {!formData.isFree && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 bg-white rounded-lg border">
                        <div>
                          <label htmlFor="ticketPrice" className="block text-sm font-semibold text-gray-700 mb-2">
                            Ticket Price (₹) *
                          </label>
                          <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="number"
                              id="ticketPrice"
                              name="ticketPrice"
                              value={formData.ticketPrice}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Enter ticket price"
                              min="0"
                              step="0.01"
                              required={!formData.isFree}
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="capacity" className="block text-sm font-semibold text-gray-700 mb-2">
                            Event Capacity
                          </label>
                          <div className="relative">
                            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="number"
                              id="capacity"
                              name="capacity"
                              value={formData.capacity}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Maximum attendees"
                              min="1"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.isFree && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="capacity" className="block text-sm font-semibold text-gray-700 mb-2">
                            Event Capacity
                          </label>
                          <div className="relative">
                            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                              type="number"
                              id="capacity"
                              name="capacity"
                              value={formData.capacity}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Maximum attendees (optional)"
                              min="1"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="language" className="block text-sm font-semibold text-gray-700 mb-2">
                            Primary Language
                          </label>
                          <select
                            id="language"
                            name="language"
                            value={formData.language}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          >
                            {languages.map((lang) => (
                              <option key={lang} value={lang}>
                                {lang}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-purple-600" />
                    Contact Information
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contactPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Contact Phone *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          id="contactPhone"
                          name="contactPhone"
                          value={formData.contactPhone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contactEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                        Contact Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          id="contactEmail"
                          name="contactEmail"
                          value={formData.contactEmail}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="contact@example.com"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="website" className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Website or Registration Link
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="url"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="https://your-event-website.com or registration link"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Additional Details */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Additional Event Details</h2>
                  <p className="text-gray-600">Add extra information to make your event more discoverable</p>
                </div>

                {/* Tags and Keywords */}
                <div className="bg-indigo-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Tag className="h-5 w-5 mr-2 text-indigo-600" />
                    Tags & Keywords
                  </h3>
                  
                  <div>
                    <label htmlFor="tags" className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Tags
                    </label>
                    <input
                      type="text"
                      id="tags"
                      name="tags"
                      value={formData.tags}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="music, festival, outdoor, family-friendly, traditional, dance (comma separated)"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Add relevant tags to help people discover your event through search
                    </p>
                  </div>
                </div>

                {/* Event Facilities */}
                <div className="bg-orange-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Star className="h-5 w-5 mr-2 text-orange-600" />
                    Event Facilities
                  </h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {facilityOptions.map((facility) => (
                      <label key={facility} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="facilities"
                          value={facility}
                          checked={formData.facilities.includes(facility)}
                          onChange={handleChange}
                          className="mr-2 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-700">{facility}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Additional Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="ageRestriction" className="block text-sm font-semibold text-gray-700 mb-2">
                      Age Restriction
                    </label>
                    <select
                      id="ageRestriction"
                      name="ageRestriction"
                      value={formData.ageRestriction}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">No Age Restriction</option>
                      <option value="18+">18+ Only</option>
                      <option value="21+">21+ Only</option>
                      <option value="family">Family Friendly</option>
                      <option value="kids">Kids Event</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="dresscode" className="block text-sm font-semibold text-gray-700 mb-2">
                      Dress Code
                    </label>
                    <input
                      type="text"
                      id="dresscode"
                      name="dresscode"
                      value={formData.dresscode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., Casual, Formal, Traditional, Ethnic wear"
                    />
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="bg-pink-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Social Media (Optional)
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="socialMedia.facebook" className="block text-sm font-medium text-gray-700 mb-2">
                        Facebook Page
                      </label>
                      <input
                        type="url"
                        name="socialMedia.facebook"
                        value={formData.socialMedia.facebook}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="https://facebook.com/your-page"
                      />
                    </div>

                    <div>
                      <label htmlFor="socialMedia.instagram" className="block text-sm font-medium text-gray-700 mb-2">
                        Instagram
                      </label>
                      <input
                        type="url"
                        name="socialMedia.instagram"
                        value={formData.socialMedia.instagram}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="https://instagram.com/your-handle"
                      />
                    </div>

                    <div>
                      <label htmlFor="socialMedia.twitter" className="block text-sm font-medium text-gray-700 mb-2">
                        Twitter
                      </label>
                      <input
                        type="url"
                        name="socialMedia.twitter"
                        value={formData.socialMedia.twitter}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="https://twitter.com/your-handle"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-8 border-t border-gray-200 mt-8">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    ← Previous
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  Step {currentStep} of 4
                </span>
                
                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading || !isStepValid()}
                    className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center font-medium"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Publishing Event...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-5 w-5" />
                        Publish Event
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Help & Guidelines */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center">
              <Info className="h-5 w-5 mr-2" />
              Event Publishing Guidelines
            </h3>
            <ul className="text-blue-700 space-y-2 text-sm">
              <li>• All events are reviewed by our team before going live</li>
              <li>• Approval typically takes 2-4 hours during business days</li>
              <li>• Events must comply with local laws and regulations</li>
              <li>• Provide accurate information to avoid rejection</li>
              <li>• High-quality images increase event visibility</li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Tips for Success
            </h3>
            <ul className="text-green-700 space-y-2 text-sm">
              <li>• Use clear, descriptive titles that capture attention</li>
              <li>• Include complete event details and agenda</li>
              <li>• Add relevant tags for better discoverability</li>
              <li>• Provide multiple contact methods</li>
              <li>• Update event details if anything changes</li>
            </ul>
          </div>
        </div>

        {/* Event Status Info */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">What happens after submission?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-yellow-200 rounded-full flex items-center justify-center font-bold text-yellow-800">1</div>
              <div>
                <p className="font-medium text-yellow-800">Review Process</p>
                <p className="text-yellow-700">Our team reviews your event for quality and compliance</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center font-bold text-green-800">2</div>
              <div>
                <p className="font-medium text-green-800">Approval & Publishing</p>
                <p className="text-green-700">Once approved, your event goes live and becomes searchable</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center font-bold text-blue-800">3</div>
              <div>
                <p className="font-medium text-blue-800">Promotion & Bookings</p>
                <p className="text-blue-700">Users can discover, bookmark, and register for your event</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEvent;