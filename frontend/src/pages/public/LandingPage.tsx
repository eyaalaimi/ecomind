import { Link } from 'react-router-dom';
import { ArrowRight, Users, ShoppingBag, Leaf, MessageCircle, TrendingUp, Heart, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function LandingPage() {
  const features = [
    {
      icon: Users,
      title: 'Social Connection',
      description: 'Connect with a supportive community, join discussion groups, and chat with mental health specialists.',
      image: 'https://images.unsplash.com/photo-1761957374132-a5137e99f26c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2NDQzODk1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: ShoppingBag,
      title: 'Eco-Friendly Marketplace',
      description: 'Discover and purchase sustainable, eco-friendly products from verified sellers.',
      image: 'https://images.unsplash.com/photo-1633878353628-5fc8b983325c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28lMjBmcmllbmRseSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2NDQ0MTk5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Leaf,
      title: 'Environmental Initiatives',
      description: 'Participate in local environmental projects, earn green points, and make a real impact.',
      image: 'https://images.unsplash.com/photo-1760992004129-af025de65367?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwYWN0aXZpc20lMjBuYXR1cmV8ZW58MXx8fHwxNzY0NDQ3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Active Users' },
    { value: '500+', label: 'Initiatives' },
    { value: '2,000+', label: 'Eco Products' },
    { value: '50+', label: 'Specialists' },
  ];

  const benefits = [
    'Connect with mental health specialists',
    'Join supportive discussion groups',
    'Shop eco-friendly products',
    'Earn green points for sustainable actions',
    'Participate in environmental initiatives',
    'Access mental health resources',
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-gray-900">
                Welcome to <span className="text-green-600">ECOMIND</span>
              </h1>
              <p className="text-gray-600 text-xl">
                A digital platform that supports mental well-being, social connection, and environmental action. Join our community and make a difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1604881991720-f91add269bed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBzdXBwb3J0fGVufDF8fHx8MTc2NDQyMDY4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mental health support"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-white mb-2">{stat.value}</div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Three Pillars of Change</h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Ecomind combines social support, sustainable commerce, and environmental action into one powerful platform.
            </p>
          </div>

          <div className="space-y-24">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                    }`}
                >
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-2xl">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-lg">{feature.description}</p>
                    <Link
                      to={index === 0 ? '/forum' : index === 1 ? '/marketplace' : '/initiatives'}
                      className="inline-flex items-center text-green-600 hover:text-green-700 transition space-x-2"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="rounded-2xl shadow-xl w-full h-96 object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-gray-900 mb-6">Why Join Ecomind?</h2>
              <p className="text-gray-600 text-lg mb-8">
                Become part of a growing community committed to personal well-being and environmental sustainability.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-gray-900 mb-6">Ready to Make a Difference?</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                />
                <Link
                  to="/register"
                  className="w-full inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition space-x-2"
                >
                  <span>Join Ecomind</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-white mb-6">Start Your Journey Today</h2>
          <p className="text-white text-xl mb-8">
            Join thousands of people making a positive impact on their mental health and the environment.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-lg hover:bg-gray-100 transition space-x-2"
          >
            <span>Create Free Account</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
