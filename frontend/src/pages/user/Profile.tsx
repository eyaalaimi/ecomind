import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, MapPin, Calendar, Award, Edit2, MessageCircle } from 'lucide-react';
import { usersAPI } from '../../services/api';

interface UserStats {
  greenPoints: number;
  forumPosts: number;
  initiativesJoined: number;
  orders: number;
}

export default function Profile() {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    greenPoints: 0,
    forumPosts: 0,
    initiativesJoined: 0,
    orders: 0,
  });
  const [loading, setLoading] = useState(true);

  // In production, fetch user by userId if different from currentUser
  const isOwnProfile = !userId || userId === currentUser?.id;
  const profileUser = currentUser; // Replace with fetched user data

  useEffect(() => {
    const fetchStats = async () => {
      if (isOwnProfile && currentUser) {
        try {
          const data = await usersAPI.getStats() as UserStats;
          setStats(data);
        } catch (error) {
          console.error('Failed to fetch stats:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchStats();
  }, [isOwnProfile, currentUser]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-green-500 to-blue-500"></div>

          {/* Profile Info */}
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-end md:space-x-6 -mt-16">
              {/* Avatar */}
              <div className="relative mb-4 md:mb-0">
                {profileUser?.avatar ? (
                  <img
                    src={profileUser.avatar}
                    alt={profileUser.name}
                    className="w-32 h-32 rounded-full border-4 border-white object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-white bg-green-600 text-white flex items-center justify-center text-4xl">
                    {profileUser?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 bg-green-500 text-white rounded-full p-2">
                  <Award className="h-5 w-5" />
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-gray-900 mb-2">{profileUser?.name}</h1>
                    <div className="flex flex-wrap gap-4 text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>{profileUser?.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Joined November 2025</span>
                      </div>
                    </div>
                  </div>

                  {isOwnProfile ? (
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      <Edit2 className="h-4 w-4" />
                      <span>Edit Profile</span>
                    </button>
                  ) : (
                    <button className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 p-6 bg-gray-50 rounded-lg">
              <div className="text-center">
                <div className="text-gray-900 text-2xl mb-1">
                  {loading ? '...' : (isOwnProfile ? stats.greenPoints : profileUser?.greenPoints || 0)}
                </div>
                <div className="text-gray-600">Green Points</div>
              </div>
              <div className="text-center">
                <div className="text-gray-900 text-2xl mb-1">
                  {loading ? '...' : (isOwnProfile ? stats.forumPosts : 0)}
                </div>
                <div className="text-gray-600">Forum Posts</div>
              </div>
              <div className="text-center">
                <div className="text-gray-900 text-2xl mb-1">
                  {loading ? '...' : (isOwnProfile ? stats.initiativesJoined : 0)}
                </div>
                <div className="text-gray-600">Initiatives</div>
              </div>
              <div className="text-center">
                <div className="text-gray-900 text-2xl mb-1">
                  {loading ? '...' : (isOwnProfile ? stats.orders : 0)}
                </div>
                <div className="text-gray-600">Orders</div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-4">About</h2>
              <p className="text-gray-600">
                Passionate about mental health awareness and environmental sustainability.
                Active member of the Ecomind community, participating in local initiatives
                and supporting eco-friendly businesses.
              </p>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-gray-900 mb-1">Joined Beach Cleanup Initiative</p>
                  <p className="text-gray-500 text-sm">2 hours ago</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-gray-900 mb-1">Posted in Mental Health forum</p>
                  <p className="text-gray-500 text-sm">1 day ago</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1">Ordered Eco-Friendly Products</p>
                  <p className="text-gray-500 text-sm">3 days ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-4">Badges & Achievements</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-2">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="text-gray-600 text-xs">Eco Warrior</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="text-gray-600 text-xs">Active Member</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="text-gray-600 text-xs">Helpful</p>
                </div>
              </div>
            </div>

            {/* Impact Summary */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl shadow-lg p-6">
              <h3 className="text-white mb-4">Impact Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-green-100 text-sm">CO2 Saved</p>
                  <p className="text-white text-xl">45 kg</p>
                </div>
                <div>
                  <p className="text-green-100 text-sm">Trees Planted</p>
                  <p className="text-white text-xl">12</p>
                </div>
                <div>
                  <p className="text-green-100 text-sm">Hours Volunteered</p>
                  <p className="text-white text-xl">28</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
