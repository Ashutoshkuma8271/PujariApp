import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { pujaTypes, samagriLists, reviews } from './mockData';

const PanditProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allPandits } = useSelector((state) => state.pandits);
  const [pandit, setPandit] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [activeTab, setActiveTab] = useState('services');

  useEffect(() => {
    const foundPandit = allPandits.find(p => p.id === parseInt(id));
    setPandit(foundPandit);
  }, [id, allPandits]);

  if (!pandit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="font-display text-2xl font-bold">Pandit not found</h2>
        </div>
      </div>
    );
  }

  const panditReviews = reviews.filter(r => r.panditId === pandit.id);

  const handleBookService = (service) => {
    const puja = pujaTypes.find(p => p.id === service.pujaId);
    navigate('/booking', {
      state: {
        pandit,
        service,
        puja
      }
    });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-devotional-saffron hover:text-devotional-sacred mb-6"
        >
          ← Back to Search
        </button>

        {/* Profile Header */}
        <div className="card-devotional mb-8">
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <img
                src={pandit.profileImage}
                alt={pandit.name}
                className="w-32 h-32 rounded-full border-4 border-devotional-gold"
              />
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
                    {pandit.name}
                  </h1>
                  {pandit.verified && (
                    <span className="badge bg-green-100 text-green-700">
                      ✓ Verified
                    </span>
                  )}
                  {pandit.onlineAvailable && (
                    <span className="badge-saffron">
                      📹 Online Available
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(pandit.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                        ⭐
                      </span>
                    ))}
                    <span className="ml-2 font-semibold">{pandit.rating}</span>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">
                    {pandit.reviews} reviews
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    • {pandit.experience} years exp.
                  </span>
                </div>

                <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                  <span className="mr-2">📍</span>
                  <span>{pandit.location.city}, {pandit.location.state} - {pandit.location.pincode}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {pandit.languages.map((lang, idx) => (
                    <span key={idx} className="badge-gold">
                      {lang}
                    </span>
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300">
                  {pandit.about}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {['services', 'availability', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-devotional-saffron text-devotional-saffron'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pandit.services.map((service) => {
                const puja = pujaTypes.find(p => p.id === service.pujaId);
                return (
                  <div key={service.pujaId} className="card">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-4xl">{puja.icon}</span>
                          <div>
                            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                              {puja.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {puja.duration}
                            </p>
                          </div>
                        </div>
                        {service.samagriIncluded && (
                          <span className="badge bg-green-100 text-green-700 text-xs">
                            ✓ Samagri Included
                          </span>
                        )}
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        {puja.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div>
                          <p className="text-2xl font-bold text-devotional-saffron">
                            ₹{service.price}
                          </p>
                          {!service.samagriIncluded && (
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              + Samagri costs
                            </p>
                          )}
                        </div>
                        <div className="space-x-2">
                          <button
                            onClick={() => setSelectedService(selectedService === service.pujaId ? null : service.pujaId)}
                            className="btn-secondary text-sm px-4 py-2"
                          >
                            {selectedService === service.pujaId ? 'Hide' : 'View'} Samagri
                          </button>
                          <button
                            onClick={() => handleBookService(service)}
                            className="btn-primary text-sm px-4 py-2"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>

                      {/* Samagri List */}
                      {selectedService === service.pujaId && samagriLists[service.pujaId] && (
                        <div className="mt-4 p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                          <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                            Required Samagri:
                          </h4>
                          <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300">
                            {samagriLists[service.pujaId].map((item, idx) => (
                              <li key={idx} className="flex items-center">
                                <span className="mr-2">✓</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Availability Tab */}
          {activeTab === 'availability' && (
            <div className="card">
              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Weekly Availability
                </h3>
                <div className="space-y-4">
                  {Object.entries(pandit.availability).map(([day, slots]) => (
                    <div key={day} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                      <span className="font-semibold text-gray-900 dark:text-white capitalize w-32">
                        {day}
                      </span>
                      <div className="flex-1 flex flex-wrap gap-2">
                        {slots.length > 0 ? (
                          slots.map((slot, idx) => (
                            <span key={idx} className="badge-saffron">
                              {slot}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500 dark:text-gray-400">Not Available</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {panditReviews.length > 0 ? (
                panditReviews.map((review) => (
                  <div key={review.id} className="card">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-full bg-devotional-gold bg-opacity-20 flex items-center justify-center text-xl font-bold text-devotional-saffron">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {review.userName}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {new Date(review.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[...Array(review.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400">⭐</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">
                        {review.comment}
                      </p>
                      {review.verified && (
                        <span className="inline-flex items-center mt-2 text-xs text-green-600 dark:text-green-400">
                          ✓ Verified Booking
                        </span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="card p-12 text-center">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    No Reviews Yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Be the first to review this pandit
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PanditProfile;
