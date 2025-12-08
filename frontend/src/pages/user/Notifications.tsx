import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { markAsRead, markAllAsRead } from '../../store/slices/notificationSlice';
import { Bell, MessageSquare, Heart, ShoppingBag, Leaf, CheckCheck } from 'lucide-react';

export default function Notifications() {
  const { notifications, unreadCount } = useSelector((state: RootState) => state.notifications);
  const dispatch = useDispatch();

  const getIcon = (type: string) => {
    switch (type) {
      case 'message': return MessageSquare;
      case 'like': return Heart;
      case 'order': return ShoppingBag;
      case 'initiative': return Leaf;
      default: return Bell;
    }
  };

  const mockNotifications = [
    { id: '1', type: 'message', title: 'New Message', message: 'John Doe sent you a message', read: false, createdAt: '2 hours ago' },
    { id: '2', type: 'like', title: 'Post Liked', message: '15 people liked your post', read: false, createdAt: '5 hours ago' },
    { id: '3', type: 'initiative', title: 'Initiative Update', message: 'Beach Cleanup event tomorrow', read: true, createdAt: '1 day ago' },
    { id: '4', type: 'order', title: 'Order Shipped', message: 'Your order #1234 has been shipped', read: true, createdAt: '2 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-2">
              {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          {mockNotifications.some(n => !n.read) && (
            <button
              onClick={() => dispatch(markAllAsRead())}
              className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition"
            >
              <CheckCheck className="h-5 w-5" />
              <span>Mark all as read</span>
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
          {mockNotifications.length === 0 ? (
            <div className="p-12 text-center">
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No notifications yet</p>
            </div>
          ) : (
            mockNotifications.map((notification) => {
              const Icon = getIcon(notification.type);
              return (
                <div
                  key={notification.id}
                  className={`p-6 hover:bg-gray-50 transition cursor-pointer ${
                    !notification.read ? 'bg-green-50' : ''
                  }`}
                  onClick={() => dispatch(markAsRead(notification.id))}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      notification.type === 'message' ? 'bg-blue-100 text-blue-600' :
                      notification.type === 'like' ? 'bg-red-100 text-red-600' :
                      notification.type === 'initiative' ? 'bg-green-100 text-green-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`${!notification.read ? 'text-gray-900' : 'text-gray-700'} mb-1`}>
                            {notification.title}
                          </p>
                          <p className="text-gray-600">{notification.message}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm mt-2">{notification.createdAt}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
