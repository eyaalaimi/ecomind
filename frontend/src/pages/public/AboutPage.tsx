import { Users, Target, Award, Heart } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Mental Well-being',
      description: 'We prioritize mental health support through accessible resources, specialist connections, and peer support.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building meaningful connections through forums, groups, and real-time communication.',
    },
    {
      icon: Target,
      title: 'Sustainability',
      description: 'Promoting eco-friendly practices through our marketplace and environmental initiatives.',
    },
    {
      icon: Award,
      title: 'Impact',
      description: 'Rewarding positive actions with green points and celebrating collective achievements.',
    },
  ];

  const team = [
    { name: 'Mission', description: 'To create a digital ecosystem that empowers individuals to improve their mental health while contributing to environmental sustainability.' },
    { name: 'Vision', description: 'A world where mental well-being and environmental action go hand in hand, supported by a thriving community.' },
    { name: 'Values', description: 'Empathy, sustainability, community, transparency, and continuous improvement.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-gray-900 mb-6">About Ecomind</h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            We're building a platform that brings together mental health support, social connection, eco-friendly commerce, and environmental action.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                <h3 className="text-gray-900 mb-4">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              The principles that guide everything we do at Ecomind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-6">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Three Pillars of Ecomind</h2>
          </div>

          <div className="space-y-12">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
              <h3 className="text-gray-900 mb-4">🟩 Social Pillar</h3>
              <p className="text-gray-600 mb-4">
                Connect with a supportive community, access mental health resources, and engage with specialists.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Forum with categories for Mental Health, Wellness, and Ecology</li>
                <li>• Real-time chat (one-to-one and group conversations)</li>
                <li>• Directory of psychologists, coaches, and wellness specialists</li>
                <li>• Public and private discussion groups</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-8 rounded-2xl">
              <h3 className="text-gray-900 mb-4">🟧 Economic Pillar (Marketplace)</h3>
              <p className="text-gray-600 mb-4">
                Shop for verified eco-friendly products and support sustainable businesses.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Curated marketplace of eco-friendly products</li>
                <li>• Seller accounts with product management tools</li>
                <li>• Admin validation ensuring product quality and sustainability</li>
                <li>• Reviews and ratings system for transparency</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-8 rounded-2xl">
              <h3 className="text-gray-900 mb-4">🟦 Environmental Pillar</h3>
              <p className="text-gray-600 mb-4">
                Participate in local initiatives, attend events, and earn rewards for sustainable actions.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Browse and join environmental initiatives</li>
                <li>• Create and manage your own initiatives</li>
                <li>• Events calendar with participation tracking</li>
                <li>• Green points reward system for active participation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-white mb-4">Our Impact So Far</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-white mb-2">10,000+</div>
              <div className="text-green-100">Active Community Members</div>
            </div>
            <div className="text-center">
              <div className="text-white mb-2">500+</div>
              <div className="text-green-100">Environmental Initiatives</div>
            </div>
            <div className="text-center">
              <div className="text-white mb-2">2,000+</div>
              <div className="text-green-100">Eco Products Listed</div>
            </div>
            <div className="text-center">
              <div className="text-white mb-2">1M+</div>
              <div className="text-green-100">Green Points Earned</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
