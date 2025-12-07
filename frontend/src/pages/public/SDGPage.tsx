import { Target, Heart, Users, Leaf, TrendingUp, Award } from 'lucide-react';

export default function SDGPage() {
  const sdgs = [
    {
      number: 3,
      title: 'Good Health and Well-being',
      description: 'Through our mental health support system, specialist directory, and wellness resources.',
      icon: Heart,
      color: 'bg-green-600',
    },
    {
      number: 12,
      title: 'Responsible Consumption and Production',
      description: 'Our eco-friendly marketplace promotes sustainable products and conscious consumerism.',
      icon: Leaf,
      color: 'bg-yellow-600',
    },
    {
      number: 13,
      title: 'Climate Action',
      description: 'Environmental initiatives and events that drive real climate action in local communities.',
      icon: Target,
      color: 'bg-blue-600',
    },
    {
      number: 11,
      title: 'Sustainable Cities and Communities',
      description: 'Building resilient communities through social connections and local environmental action.',
      icon: Users,
      color: 'bg-orange-600',
    },
  ];

  const contributions = [
    {
      title: 'Mental Health Access',
      description: 'Connecting individuals with licensed mental health professionals through our specialist directory.',
      impact: '50+ specialists available',
    },
    {
      title: 'Sustainable Marketplace',
      description: 'Verified eco-friendly products that reduce environmental impact and support sustainable businesses.',
      impact: '2,000+ eco products',
    },
    {
      title: 'Environmental Participation',
      description: 'Local initiatives that enable community members to take direct climate action.',
      impact: '500+ active initiatives',
    },
    {
      title: 'Community Building',
      description: 'Forums and groups that foster supportive relationships and knowledge sharing.',
      impact: '10,000+ active members',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Target className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-white mb-6">Aligned with UN Sustainable Development Goals</h1>
          <p className="text-white text-xl max-w-3xl mx-auto">
            Ecomind is committed to contributing to the United Nations Sustainable Development Goals through our platform and community initiatives.
          </p>
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Our SDG Commitments</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              We directly contribute to four key Sustainable Development Goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sdgs.map((sdg, index) => {
              const Icon = sdg.icon;
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`${sdg.color} text-white w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white">SDG {sdg.number}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">{sdg.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{sdg.description}</p>
                  <div className={`inline-flex items-center justify-center w-12 h-12 ${sdg.color} bg-opacity-10 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${sdg.color.replace('bg-', 'text-')}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Contributions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">How We're Making a Difference</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Concrete actions and measurable impact toward achieving the SDGs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {contributions.map((contribution, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-gray-900 mb-4">{contribution.title}</h3>
                <p className="text-gray-600 mb-4">{contribution.description}</p>
                <div className="flex items-center space-x-2 text-green-600">
                  <Award className="h-5 w-5" />
                  <span>{contribution.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <TrendingUp className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-white mb-4">Measurable Impact</h2>
            <p className="text-white text-lg max-w-3xl mx-auto">
              Our platform tracks and measures impact across all three pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-center">
              <div className="text-white mb-2">Social Impact</div>
              <ul className="text-white space-y-2">
                <li>10,000+ forum discussions</li>
                <li>50+ mental health specialists</li>
                <li>5,000+ peer support connections</li>
              </ul>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-center">
              <div className="text-white mb-2">Economic Impact</div>
              <ul className="text-white space-y-2">
                <li>2,000+ eco products</li>
                <li>500+ sustainable sellers</li>
                <li>$1M+ in eco-commerce</li>
              </ul>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-center">
              <div className="text-white mb-2">Environmental Impact</div>
              <ul className="text-white space-y-2">
                <li>500+ initiatives launched</li>
                <li>20,000+ participants</li>
                <li>1M+ green points earned</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">2030 Goals</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Our ambitious targets aligned with the 2030 Agenda for Sustainable Development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-green-600 mb-2">100,000+</div>
              <div className="text-gray-700">Active Users</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-green-600 mb-2">5,000+</div>
              <div className="text-gray-700">Initiatives</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-green-600 mb-2">200+</div>
              <div className="text-gray-700">Specialists</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-green-600 mb-2">50,000+</div>
              <div className="text-gray-700">Eco Products</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
