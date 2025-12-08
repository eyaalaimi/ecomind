import { Link } from 'react-router-dom';
import { Search, Star, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { specialistsAPI } from '../../services/api';

export default function SpecialistDirectory() {
  const [specialists, setSpecialists] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadSpecialists();
  }, []);

  const loadSpecialists = async () => {
    const data = await specialistsAPI.getAll();
    setSpecialists(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Mental Health Specialists</h1>
          <p className="text-gray-600">Connect with licensed professionals</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search specialists..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialists.map((specialist) => (
            <Link
              key={specialist.id}
              to={`/specialists/${specialist.id}`}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={specialist.image}
                  alt={specialist.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
                <h3 className="text-gray-900 mb-1">{specialist.name}</h3>
                <p className="text-green-600 mb-2">{specialist.specialty}</p>
                <p className="text-gray-600 text-sm mb-4">{specialist.experience} experience</p>
                <div className="flex items-center space-x-2 text-yellow-500 mb-4">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="text-gray-900">{specialist.rating}</span>
                  <span className="text-gray-600">({specialist.reviews} reviews)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{specialist.bio}</p>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Contact</span>
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
