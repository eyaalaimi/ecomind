import { useParams } from 'react-router-dom';
import { Users, MessageSquare, Settings } from 'lucide-react';

export default function GroupDetails() {
  const { groupId } = useParams();
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-gray-900 mb-2">Mental Health Support</h1>
              <p className="text-gray-600">A safe space to discuss mental health</p>
              <div className="flex items-center space-x-2 text-gray-600 mt-2">
                <Users className="h-5 w-5" />
                <span>234 members</span>
              </div>
            </div>
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              Join Group
            </button>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-gray-900 mb-4">Recent Discussions</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-900 mb-2">Discussion topic {i}</p>
                  <p className="text-gray-600 text-sm">Posted 2 hours ago</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
