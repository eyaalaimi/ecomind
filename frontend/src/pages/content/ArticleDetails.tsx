import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { articlesAPI } from '../../services/api';

export default function ArticleDetails() {
  const { articleId } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (articleId) {
      loadArticle();
    }
  }, [articleId]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      const data = await articlesAPI.getById(articleId!);
      setArticle(data);
    } catch (error) {
      console.error('Error loading article:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">Loading...</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-600">Article not found</p>
        </div>
      </div>
    );
  }

  const author = article.author || {};
  const authorName = author.username || 'Unknown Author';
  const authorAvatar = author.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=10b981&color=fff`;
  const createdAt = article.createdAt ? new Date(article.createdAt).toLocaleDateString() : 'Recently';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/articles" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition mb-6">
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Articles</span>
        </Link>

        {/* Article */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Article Header */}
          <div className="mb-6">
            {article.category && (
              <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm mb-4">
                {article.category}
              </span>
            )}
            <h1 className="text-gray-900 text-3xl mb-4">{article.title}</h1>
            
            {/* Author Info */}
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200">
              <img
                src={authorAvatar}
                alt={authorName}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-gray-900 font-medium">{authorName}</p>
                <div className="flex items-center space-x-2 text-gray-600 text-sm">
                  <Calendar className="h-4 w-4" />
                  <span>{createdAt}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{article.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
