import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { MessageSquare, ShoppingBag, Leaf, Calendar, TrendingUp, Award, Users, Package } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Green Points', value: user?.greenPoints || 0, icon: Leaf, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Forum Posts', value: 23, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Initiatives Joined', value: 5, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Orders', value: 8, icon: Package, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  const recentActivity = [
    { type: 'initiative', title: 'Joined Beach Cleanup Initiative', time: '2 hours ago' },
    { type: 'post', title: 'Commented on "Mental Health Tips"', time: '5 hours ago' },
    { type: 'order', title: 'Ordered Eco-Friendly Water Bottle', time: '1 day ago' },
    { type: 'points', title: 'Earned 50 green points', time: '2 days ago' },
  ];

  const quickActions = [
    { title: 'Browse Forum', description: 'Join discussions', link: '/forum', icon: MessageSquare, color: 'bg-blue-600' },
    { title: 'Shop Marketplace', description: 'Eco-friendly products', link: '/marketplace', icon: ShoppingBag, color: 'bg-green-600' },
    { title: 'Find Initiatives', description: 'Make an impact', link: '/initiatives', icon: Leaf, color: 'bg-emerald-600' },
    { title: 'View Events', description: 'Upcoming activities', link: '/events', icon: Calendar, color: 'bg-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600">Here's what's happening with your Ecomind journey.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <TrendingUp className="h-5 w-5 text-gray-400" />
                </div>
                <div className="text-gray-900 text-3xl mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={index}
                      to={action.link}
                      className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition"
                    >
                      <div className={`${action.color} text-white w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-gray-900">{action.title}</div>
                        <div className="text-gray-600 text-sm">{action.description}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-gray-900">{activity.title}</p>
                      <p className="text-gray-500 text-sm">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Green Points Card */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="h-6 w-6" />
                <h3 className="text-white">Green Points</h3>
              </div>
              <div className="text-white text-4xl mb-2">{user?.greenPoints || 0}</div>
              <p className="text-green-100 mb-4">Keep earning by participating in initiatives!</p>
              <Link to="/initiatives" className="inline-flex items-center space-x-2 text-white hover:text-green-100">
                <span>Find Initiatives</span>
              </Link>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-4">Recommended For You</h3>
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-gray-900 mb-1">Urban Garden Initiative</p>
                  <p className="text-gray-600 text-sm">Join 45 others in creating green spaces</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-gray-900 mb-1">Eco-Friendly Products</p>
                  <p className="text-gray-600 text-sm">New sustainable items in marketplace</p>
                </div>
                <div>
                  <p className="text-gray-900 mb-1">Mental Health Workshop</p>
                  <p className="text-gray-600 text-sm">This Saturday at 2 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
