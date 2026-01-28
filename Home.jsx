import React from 'react';
import { useNavigate } from 'react-router-dom';
import { pujaTypes } from './mockData';
import PujaCard from './PujaCard';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🔍',
      title: 'Find Qualified Pandits',
      description: 'Search verified pandits based on location, expertise, and availability'
    },
    {
      icon: '📅',
      title: 'Easy Booking',
      description: 'Book your puja online with instant confirmation and calendar sync'
    },
    {
      icon: '💰',
      title: 'Transparent Pricing',
      description: 'See clear pricing upfront with no hidden charges'
    },
    {
      icon: '📹',
      title: 'Online Pujas',
      description: 'Attend pujas remotely via video call from anywhere'
    },
    {
      icon: '⭐',
      title: 'Verified Reviews',
      description: 'Read authentic reviews from real devotees'
    },
    {
      icon: '🛡️',
      title: 'Secure Payments',
      description: 'Safe and secure online payment options'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Bhopal',
      rating: 5,
      comment: 'Amazing platform! Found the perfect pandit for our Grih Pravesh. Very professional and knowledgeable.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'
    },
    {
      name: 'Rahul Verma',
      location: 'Indore',
      rating: 5,
      comment: 'Booking was so easy and the pandit arrived on time. Highly recommended!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul'
    },
    {
      name: 'Amit Kumar',
      location: 'Bhopal',
      rating: 5,
      comment: 'The online puja feature is brilliant. We could include our family from abroad.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-devotional-saffron/10 via-transparent to-devotional-gold/10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Decorative Om Symbol */}
            <div className="text-8xl animate-float opacity-20">🕉️</div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 dark:text-white">
              Find Your Perfect
              <span className="block text-gradient mt-2">Pandit Ji</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-body">
              Connect with verified, experienced pandits for all your spiritual ceremonies and pujas
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button 
                onClick={() => navigate('/search')}
                className="btn-primary text-lg px-8 py-4"
              >
                Find Pandits Near You 🔍
              </button>
              <button 
                onClick={() => navigate('/pandit/signup')}
                className="btn-secondary text-lg px-8 py-4"
              >
                Join as Pandit
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient">500+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Verified Pandits</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient">10k+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Pujas Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient">4.8★</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Pujas Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Popular Pujas
            </h2>
            <div className="decorative-line mx-auto"></div>
            <p className="text-gray-600 dark:text-gray-300 mt-4">
              Choose from a wide range of traditional Hindu ceremonies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pujaTypes.slice(0, 8).map((puja) => (
              <PujaCard 
                key={puja.id} 
                puja={puja}
                onClick={() => navigate('/search', { state: { pujaType: puja.id } })}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/pujas')}
              className="btn-secondary"
            >
              View All Puja Types
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose PanditJi?
            </h2>
            <div className="decorative-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="card text-center p-8 hover:shadow-2xl transition-shadow"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <div className="decorative-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Search', desc: 'Find pandits by location & puja type', icon: '🔍' },
              { step: '2', title: 'Compare', desc: 'Check profiles, reviews & pricing', icon: '📊' },
              { step: '3', title: 'Book', desc: 'Select date, time & confirm booking', icon: '📅' },
              { step: '4', title: 'Connect', desc: 'Meet in-person or join online', icon: '🙏' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-devotional-saffron to-devotional-gold rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                  {item.step}
                </div>
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Devotees Say
            </h2>
            <div className="decorative-line mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="card p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic">
                  "{testimonial.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-devotional-saffron to-devotional-sacred text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ready to Book Your Puja?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied devotees who trust PanditJi for their spiritual needs
          </p>
          <button 
            onClick={() => navigate('/search')}
            className="bg-white text-devotional-saffron px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Get Started Now →
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
