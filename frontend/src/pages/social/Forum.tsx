import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { forumAPI } from '../../services/api';
import { Search, Plus, MessageSquare, ThumbsUp, Users, Leaf, Heart } from 'lucide-react';

export default function Forum() {
  const { category } = useParams();
  const [posts, setPosts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(category || 'all');

  const categories = [
    { id: 'all', name: 'All Posts', icon: MessageSquare, color: 'text-gray-600' },
    { id: 'Mental Health', name: 'Mental Health', icon: Heart, color: 'text-pink-600' },
    { id: 'Wellness', name: 'Wellness', icon: Users, color: 'text-purple-600' },
    { id: 'Ecology', name: 'Ecology', icon: Leaf, color: 'text-green-600' },
  ];

  const [stats, setStats] = useState({ totalPosts: 0, activeUsers: 0, todayPosts: 0 });

  useEffect(() => {
    loadPosts();
    loadAllPostsForStats();
  }, [selectedCategory]);

  const loadAllPostsForStats = async () => {
    try {
      // Load all posts for stats calculation
      const data = await forumAPI.getPosts();
      
      // Calculate stats from all posts
      const totalPosts = data.length;
      const uniqueUsers = new Set(data.map((post: any) => post.user?.id).filter(Boolean)).size;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayPosts = data.filter((post: any) => {
        if (!post.createdAt) return false;
        const postDate = new Date(post.createdAt);
        postDate.setHours(0, 0, 0, 0);
        return postDate.getTime() === today.getTime();
      }).length;
      
      setStats({
        totalPosts,
        activeUsers: uniqueUsers,
        todayPosts,
      });
    } catch (error) {
      console.error('Error loading posts for stats:', error);
    }
  };

  const loadPosts = async () => {
    try {
      const data = await forumAPI.getPosts(selectedCategory === 'all' ? undefined : selectedCategory);
      setPosts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading posts:', error);
      setPosts([]);
    }
  };

  const filteredPosts = posts.filter(post => {
    const query = searchQuery.toLowerCase();
    const content = post.content?.toLowerCase() || '';
    const author = post.user?.username?.toLowerCase() || '';
    return content.includes(query) || author.includes(query);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-gray-900 mb-2">Community Forum</h1>
              <p className="text-gray-600">Share experiences, ask questions, and connect with others</p>
            </div>
            <Link
              to="/forum/new-post"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <Plus className="h-5 w-5" />
              <span>New Post</span>
            </Link>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-4">Categories</h2>
              <nav className="space-y-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                        selectedCategory === cat.id
                          ? 'bg-green-50 text-green-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${selectedCategory === cat.id ? 'text-green-600' : cat.color}`} />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-gray-900 mb-4">Forum Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Posts</span>
                    <span className="text-gray-900">{stats.totalPosts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Users</span>
                    <span className="text-gray-900">{stats.activeUsers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Today's Posts</span>
                    <span className="text-gray-900">{stats.todayPosts}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="lg:col-span-3 space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No posts found</p>
              </div>
            ) : (
              filteredPosts.map((post) => {
                const author = post.user || {};
                const authorName = author.username || 'Unknown User';
                const authorAvatar = author.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=10b981&color=fff`;
                const createdAt = post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Recently';
                
                return (
                  <Link
                    key={post.id}
                    to={`/post/${post.id}`}
                    className="block bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
                  >
                    <div className="flex items-start space-x-4">
                      {/* Author Avatar */}
                      <img
                        src={authorAvatar}
                        alt={authorName}
                        className="w-12 h-12 rounded-full object-cover"
                      />

                      {/* Post Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center space-x-4 text-gray-600 text-sm mb-2">
                              <span className="font-medium text-gray-900">{authorName}</span>
                              <span>•</span>
                              <span>{createdAt}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4 line-clamp-3">{post.content}</p>
                        {post.imageUrl && (
                          <img src={post.imageUrl} alt="Post" className="w-full rounded-lg mb-4 max-h-64 object-cover" />
                        )}
                        <div className="flex items-center space-x-6 text-gray-600 text-sm">
                          <div className="flex items-center space-x-2">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{post.likesCount || 0} likes</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MessageSquare className="h-4 w-4" />
                            <span>Comments</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
