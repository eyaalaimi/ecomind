import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { forumAPI } from '../../services/api';
import { ThumbsUp, MessageSquare, Share2, Flag, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner@2.0.3';

export default function PostView() {
  const { postId } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<any>(null);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);

  const mockComments = [
    { id: '1', author: 'Jane Smith', content: 'Great post! Very helpful tips.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', createdAt: '1 hour ago', likes: 5 },
    { id: '2', author: 'Mike Johnson', content: 'Thanks for sharing this!', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', createdAt: '3 hours ago', likes: 3 },
  ];

  useEffect(() => {
    loadPost();
  }, [postId]);

  const loadPost = async () => {
    if (postId) {
      const data = await forumAPI.getPost(postId);
      setPost(data);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    toast.success(liked ? 'Like removed' : 'Post liked!');
  };

  const handleComment = () => {
    if (comment.trim()) {
      toast.success('Comment posted!');
      setComment('');
    }
  };

  if (!post) {
    return <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">Loading...</div>
    </div>;
  }

  const author = post.user || {};
  const authorName = author.username || 'Unknown User';
  const authorAvatar = author.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=10b981&color=fff`;
  const createdAt = post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Recently';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/forum" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition mb-6">
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Forum</span>
        </Link>

        {/* Post */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          {/* Post Header */}
          <div className="flex items-start space-x-4 mb-6">
            <img src={authorAvatar} alt={authorName} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 font-medium">{authorName}</p>
                  <p className="text-gray-600 text-sm">{createdAt}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Post Content */}
          <p className="text-gray-700 mb-6 whitespace-pre-wrap">{post.content}</p>
          {post.imageUrl && (
            <img src={post.imageUrl} alt="Post" className="w-full rounded-lg mb-6 max-h-96 object-cover" />
          )}

          {/* Actions */}
          <div className="flex items-center space-x-6 pt-6 border-t border-gray-200">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 transition ${liked ? 'text-green-600' : 'text-gray-600 hover:text-green-600'}`}
            >
              <ThumbsUp className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
              <span>{(post.likesCount || 0) + (liked ? 1 : 0)} likes</span>
            </button>
            <div className="flex items-center space-x-2 text-gray-600">
              <MessageSquare className="h-5 w-5" />
              <span>{mockComments.length} comments</span>
            </div>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition">
              <Share2 className="h-5 w-5" />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition ml-auto">
              <Flag className="h-5 w-5" />
              <span>Report</span>
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-gray-900 mb-6">Comments ({mockComments.length})</h2>

          {/* Add Comment */}
          {user && (
            <div className="mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-start space-x-4">
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write a comment..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none mb-3"
                  />
                  <button
                    onClick={handleComment}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {mockComments.map((c) => (
              <div key={c.id} className="flex items-start space-x-4">
                <img src={c.avatar} alt={c.author} className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900 mb-1">{c.author}</p>
                    <p className="text-gray-700">{c.content}</p>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-gray-600 text-sm">
                    <button className="hover:text-green-600 transition">Like ({c.likes})</button>
                    <button className="hover:text-green-600 transition">Reply</button>
                    <span>{c.createdAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
