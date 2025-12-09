import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User } from 'lucide-react';
import { articlesAPI } from '../../services/api';

export default function ArticlesList() {
  const [articles, setArticles] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const mockArticles = [
    {
      id: 1,
      title: '10 Ways to Improve Your Mental Health',
      content: 'Mental health is crucial for overall well-being. Here are ten practical tips to help you maintain and improve your mental health...',
      category: 'Mental Health',
      author: { username: 'Dr. Sarah Johnson', photoUrl: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=10b981&color=fff' },
      createdAt: '2025-12-01',
    },
    {
      id: 2,
      title: 'Sustainable Living: A Beginner\'s Guide',
      content: 'Starting your journey towards sustainable living doesn\'t have to be overwhelming. Learn simple steps you can take today...',
      category: 'Sustainability',
      author: { username: 'Eco Expert', photoUrl: 'https://ui-avatars.com/api/?name=Eco+Expert&background=10b981&color=fff' },
      createdAt: '2025-12-05',
    },
    {
      id: 3,
      title: 'The Benefits of Mindfulness Meditation',
      content: 'Discover how mindfulness meditation can reduce stress, improve focus, and enhance your overall quality of life...',
      category: 'Wellness',
      author: { username: 'Mindful Living', photoUrl: 'https://ui-avatars.com/api/?name=Mindful+Living&background=10b981&color=fff' },
      createdAt: '2025-12-08',
    },
  ];

  const loadArticles = async () => {
    try {
      setLoading(true);
      const data = await articlesAPI.getAll();
      if (Array.isArray(data) && data.length > 0) {
        setArticles(data);
      } else {
        // Use mock data if backend returns empty
        setArticles(mockArticles);
      }
    } catch (error) {
      console.error('Error loading articles:', error);
      // Use mock data on error
      setArticles(mockArticles);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter(article => {
    const query = searchQuery.toLowerCase();
    const title = article.title?.toLowerCase() || '';
    const content = article.content?.toLowerCase() || '';
    const author = article.author?.username?.toLowerCase() || '';
    return title.includes(query) || content.includes(query) || author.includes(query);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Articles</h1>
          <p className="text-gray-600">Read informative articles about mental health and sustainability</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Articles List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading articles...</p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-600">No articles found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const author = article.author || {};
              const authorName = author.username || 'Unknown Author';
              const authorAvatar = author.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=10b981&color=fff`;
              const createdAt = article.createdAt ? new Date(article.createdAt).toLocaleDateString() : 'Recently';
              
              return (
                <Link
                  key={article.id}
                  to={`/articles/${article.id}`}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
                >
                  <div className="mb-4">
                    {article.category && (
                      <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm mb-3">
                        {article.category}
                      </span>
                    )}
                    <h3 className="text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3">{article.content}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <img
                        src={authorAvatar}
                        alt={authorName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-gray-900 text-sm font-medium">{authorName}</p>
                        <div className="flex items-center space-x-1 text-gray-500 text-xs">
                          <Calendar className="h-3 w-3" />
                          <span>{createdAt}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
