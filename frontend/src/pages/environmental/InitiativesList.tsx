import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Leaf, Users, Calendar, MapPin } from 'lucide-react';
import { initiativesAPI } from '../../services/api';

const mockInitiatives = [
  {
    id: 1,
    title: 'Beach Cleanup Initiative',
    description: 'Join us for a community beach cleanup to protect marine life and keep our shores beautiful. All materials provided.',
    location: 'Sunset Beach',
    date: '2025-12-15',
    greenPointsReward: 50,
    participantCount: 45,
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
  },
  {
    id: 2,
    title: 'Urban Garden Project',
    description: 'Help create community gardens in urban areas. Learn about sustainable gardening and contribute to local food production.',
    location: 'City Park',
    date: '2025-12-20',
    greenPointsReward: 75,
    participantCount: 32,
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
  },
  {
    id: 3,
    title: 'Tree Planting Day',
    description: 'Plant native trees to restore local ecosystems. Each participant will plant and care for their own tree.',
    location: 'Forest Reserve',
    date: '2025-12-18',
    greenPointsReward: 100,
    participantCount: 67,
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
  },
  {
    id: 4,
    title: 'Recycling Drive',
    description: 'Community recycling event. Bring your recyclables and learn about proper waste management practices.',
    location: 'Community Center',
    date: '2025-12-22',
    greenPointsReward: 30,
    participantCount: 28,
    imageUrl: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400',
  },
  {
    id: 5,
    title: 'Solar Panel Installation Workshop',
    description: 'Learn about renewable energy and help install solar panels for low-income families in the community.',
    location: 'Tech Hub',
    date: '2025-12-25',
    greenPointsReward: 120,
    participantCount: 15,
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
  },
  {
    id: 6,
    title: 'Water Conservation Campaign',
    description: 'Educational campaign about water conservation. Distribute water-saving devices and share conservation tips.',
    location: 'Downtown Plaza',
    date: '2025-12-17',
    greenPointsReward: 40,
    participantCount: 52,
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400',
  },
];

export default function InitiativesList() {
  const [initiatives, setInitiatives] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitiatives();
  }, []);

  const loadInitiatives = async () => {
    try {
      setLoading(true);
      const data = await initiativesAPI.getAll();
      if (Array.isArray(data) && data.length > 0) {
        setInitiatives(data);
      } else {
        // Use mock data if backend returns empty
        setInitiatives(mockInitiatives);
      }
    } catch (error) {
      console.error('Error loading initiatives:', error);
      // Use mock data on error
      setInitiatives(mockInitiatives);
    } finally {
      setLoading(false);
    }
  };

  const filteredInitiatives = initiatives.filter(initiative => {
    const query = searchQuery.toLowerCase();
    const title = initiative.title?.toLowerCase() || '';
    const description = initiative.description?.toLowerCase() || '';
    const location = initiative.location?.toLowerCase() || '';
    return title.includes(query) || description.includes(query) || location.includes(query);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-gray-900 mb-2">Environmental Initiatives</h1>
              <p className="text-gray-600">Join initiatives that make a positive impact on our planet</p>
            </div>
            <Link
              to="/initiatives/create"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <Leaf className="h-5 w-5" />
              <span>Create Initiative</span>
            </Link>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search initiatives..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Initiatives Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading initiatives...</p>
          </div>
        ) : filteredInitiatives.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Leaf className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No initiatives found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInitiatives.map((initiative) => (
              <Link
                key={initiative.id}
                to={`/initiatives/${initiative.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
              >
                <img
                  src={initiative.imageUrl || 'https://via.placeholder.com/400x200?text=Initiative'}
                  alt={initiative.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-gray-900 font-medium mb-2">{initiative.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{initiative.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {initiative.location && (
                      <div className="flex items-center space-x-2 text-gray-600 text-sm">
                        <MapPin className="h-4 w-4" />
                        <span>{initiative.location}</span>
                      </div>
                    )}
                    {initiative.date && (
                      <div className="flex items-center space-x-2 text-gray-600 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(initiative.date).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm">{initiative.participantCount || 0} participants</span>
                    </div>
                    <div className="flex items-center space-x-1 text-green-600">
                      <Leaf className="h-4 w-4" />
                      <span className="text-sm font-medium">{initiative.greenPointsReward || 0} pts</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
