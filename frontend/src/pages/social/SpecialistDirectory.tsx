import { Link } from 'react-router-dom';
import { Search, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { specialistsAPI } from '../../services/api';

const mockSpecialists = [
  {
    id: 1,
    username: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@example.com',
    bio: 'Licensed clinical psychologist with 15 years of experience in anxiety, depression, and trauma therapy. Specializes in CBT and mindfulness-based approaches.',
    photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    role: 'SPECIALIST',
  },
  {
    id: 2,
    username: 'Dr. Michael Chen',
    email: 'michael.chen@example.com',
    bio: 'Board-certified psychiatrist focusing on mood disorders and ADHD. Integrates medication management with psychotherapy for comprehensive treatment.',
    photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    role: 'SPECIALIST',
  },
  {
    id: 3,
    username: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@example.com',
    bio: 'Marriage and family therapist specializing in relationship counseling and family dynamics. Uses evidence-based approaches to help families thrive.',
    photoUrl: 'https://images.unsplash.com/photo-1594824476968-48df8a5ad053?w=400',
    role: 'SPECIALIST',
  },
  {
    id: 4,
    username: 'Dr. James Wilson',
    email: 'james.wilson@example.com',
    bio: 'Child and adolescent psychologist with expertise in developmental disorders and school-related issues. Creates safe spaces for young people to express themselves.',
    photoUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400',
    role: 'SPECIALIST',
  },
  {
    id: 5,
    username: 'Dr. Lisa Anderson',
    email: 'lisa.anderson@example.com',
    bio: 'Trauma-informed therapist specializing in PTSD and complex trauma. Uses EMDR and somatic experiencing to help clients heal from past experiences.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    role: 'SPECIALIST',
  },
  {
    id: 6,
    username: 'Dr. Robert Martinez',
    email: 'robert.martinez@example.com',
    bio: 'Addiction counselor and substance abuse specialist. Provides compassionate support for individuals and families affected by addiction.',
    photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
    role: 'SPECIALIST',
  },
];

export default function SpecialistDirectory() {
  const [specialists, setSpecialists] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSpecialists();
  }, []);

  const loadSpecialists = async () => {
    try {
      setLoading(true);
      const data = await specialistsAPI.getAll();
      if (Array.isArray(data) && data.length > 0) {
        setSpecialists(data);
      } else {
        // Use mock data if backend returns empty
        setSpecialists(mockSpecialists);
      }
    } catch (error) {
      console.error('Error loading specialists:', error);
      // Use mock data on error
      setSpecialists(mockSpecialists);
    } finally {
      setLoading(false);
    }
  };

  const filteredSpecialists = specialists.filter((specialist) => {
    const query = searchQuery.toLowerCase();
    return (
      specialist.username?.toLowerCase().includes(query) ||
      specialist.email?.toLowerCase().includes(query) ||
      specialist.bio?.toLowerCase().includes(query)
    );
  });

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
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading specialists...</p>
          </div>
        ) : filteredSpecialists.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">
              {searchQuery ? 'No specialists found matching your search.' : 'No specialists available at the moment.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpecialists.map((specialist) => (
              <Link
                key={specialist.id}
                to={`/specialists/${specialist.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={specialist.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(specialist.username || 'User')}&background=10b981&color=fff`}
                    alt={specialist.username}
                    className="w-24 h-24 rounded-full object-cover mb-4"
                  />
                  <h3 className="text-gray-900 mb-1">{specialist.username}</h3>
                  <p className="text-green-600 mb-2">Mental Health Specialist</p>
                  {specialist.bio && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{specialist.bio}</p>
                  )}
                  <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2">
                    <MessageCircle className="h-4 w-4" />
                    <span>Contact</span>
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
