import { useState } from 'react';
import { Search, Send, MoreVertical } from 'lucide-react';

export default function Chat() {
  const [message, setMessage] = useState('');
  const [selectedConversation, setSelectedConversation] = useState('1');

  const conversations = [
    { id: '1', name: 'Jane Smith', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', lastMessage: 'See you at the event!', time: '10m ago', unread: 2 },
    { id: '2', name: 'Dr. Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', lastMessage: 'Thanks for reaching out', time: '1h ago', unread: 0 },
    { id: '3', name: 'Eco Warriors Group', avatar: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400', lastMessage: 'Beach cleanup tomorrow!', time: '2h ago', unread: 5 },
  ];

  const messages = [
    { id: '1', sender: 'other', content: 'Hi! How are you?', time: '10:30 AM', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
    { id: '2', sender: 'me', content: 'I\'m doing great, thanks!', time: '10:32 AM' },
    { id: '3', sender: 'other', content: 'Are you joining the beach cleanup tomorrow?', time: '10:33 AM', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
    { id: '4', sender: 'me', content: 'Yes! I\'ll be there at 9 AM.', time: '10:35 AM' },
  ];

  return (
    <div className="h-screen bg-gray-50">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex overflow-hidden">
          {/* Conversations List */}
          <div className="w-80 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-gray-900 mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-4 flex items-center space-x-3 hover:bg-gray-50 transition border-b border-gray-100 ${
                    selectedConversation === conv.id ? 'bg-green-50' : ''
                  }`}
                >
                  <div className="relative">
                    <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full object-cover" />
                    {conv.unread > 0 && (
                      <span className="absolute top-0 right-0 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-900 truncate">{conv.name}</p>
                    <p className="text-gray-600 text-sm truncate">{conv.lastMessage}</p>
                  </div>
                  <span className="text-gray-500 text-xs">{conv.time}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                  alt="Jane Smith"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-gray-900">Jane Smith</p>
                  <p className="text-gray-600 text-sm">Active now</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <MoreVertical className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'other' && (
                    <img src={msg.avatar} alt="" className="w-8 h-8 rounded-full object-cover mr-2" />
                  )}
                  <div
                    className={`max-w-md px-4 py-2 rounded-lg ${
                      msg.sender === 'me'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p>{msg.content}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-green-100' : 'text-gray-500'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && message.trim()) {
                      setMessage('');
                    }
                  }}
                />
                <button className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
