import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const mockEvents = [
  {
    id: 1,
    title: 'Mental Health Workshop',
    description: 'Learn about stress management, mindfulness, and mental wellness practices. Interactive sessions with mental health professionals.',
    date: '2025-12-14',
    time: '2:00 PM',
    location: 'Community Center',
    attendees: 35,
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
  },
  {
    id: 2,
    title: 'Sustainable Living Expo',
    description: 'Explore eco-friendly products, attend workshops on sustainable living, and connect with like-minded individuals.',
    date: '2025-12-16',
    time: '10:00 AM',
    location: 'Convention Center',
    attendees: 120,
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400',
  },
  {
    id: 3,
    title: 'Yoga & Meditation Session',
    description: 'Outdoor yoga and meditation session in the park. All levels welcome. Bring your own mat.',
    date: '2025-12-19',
    time: '8:00 AM',
    location: 'Central Park',
    attendees: 28,
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
  },
  {
    id: 4,
    title: 'Climate Action Forum',
    description: 'Discussion on climate change solutions and community action. Featuring guest speakers and Q&A session.',
    date: '2025-12-21',
    time: '6:00 PM',
    location: 'University Hall',
    attendees: 85,
    imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400',
  },
  {
    id: 5,
    title: 'Eco-Friendly Cooking Class',
    description: 'Learn to cook delicious meals using locally sourced, sustainable ingredients. Includes recipe booklet.',
    date: '2025-12-23',
    time: '4:00 PM',
    location: 'Culinary School',
    attendees: 20,
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400',
  },
  {
    id: 6,
    title: 'Nature Walk & Bird Watching',
    description: 'Guided nature walk through the nature reserve. Learn about local flora and fauna. Binoculars provided.',
    date: '2025-12-26',
    time: '7:00 AM',
    location: 'Nature Reserve',
    attendees: 42,
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
  },
];

export default function EventsCalendar() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const filteredEvents = selectedDate
    ? mockEvents.filter(event => event.date === selectedDate)
    : mockEvents;

  // Get unique dates for calendar
  const eventDates = Array.from(new Set(mockEvents.map(e => e.date))).sort();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Events Calendar</h1>
          <p className="text-gray-600">Join upcoming events and activities in your community</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-gray-900 mb-4">Upcoming Dates</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedDate(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedDate === null
                      ? 'bg-green-50 text-green-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  All Events
                </button>
                {eventDates.map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedDate === date
                        ? 'bg-green-50 text-green-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-3">
            {filteredEvents.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No events found for this date</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredEvents.map((event) => (
                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
                  >
                    <img
                      src={event.imageUrl || 'https://via.placeholder.com/400x200?text=Event'}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-gray-900 font-medium mb-2">{event.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 text-sm">{event.attendees} attending</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
