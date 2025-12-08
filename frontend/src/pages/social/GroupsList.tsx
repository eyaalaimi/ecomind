import { Link } from 'react-router-dom';
import { Users, Lock, Globe, Plus, Search } from 'lucide-react';
import { useState } from 'react';

export default function GroupsList() {
  const [searchQuery, setSearchQuery] = useState('');

  const groups = [
    { id: '1', name: 'Mental Health Support', description: 'A safe space to discuss mental health', members: 234, privacy: 'public', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' },
    { id: '2', name: 'Eco Warriors', description: 'Environmental activists united', members: 567, privacy: 'public', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400' },
    { id: '3', name: 'Mindfulness Circle', description: 'Daily meditation and mindfulness', members: 123, privacy: 'private', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400' },
    { id: '4', name: 'Zero Waste Living', description: 'Tips for sustainable lifestyle', members: 345, privacy: 'public', image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-gray-900 mb-2">Discussion Groups</h1>
            <p className="text-gray-600">Join groups and connect with like-minded people</p>
          </div>
          <button className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            <Plus className="h-5 w-5" />
            <span>Create Group</span>
          </button>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groups..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group) => (
            <Link
              key={group.id}
              to={`/groups/${group.id}`}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
            >
              <img src={group.image} alt={group.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-900">{group.name}</h3>
                  {group.privacy === 'private' ? (
                    <Lock className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Globe className="h-5 w-5 text-gray-400" />
                  )}
                </div>
                <p className="text-gray-600 mb-4">{group.description}</p>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{group.members} members</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
