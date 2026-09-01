import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { pujaTypes, samagriLists, reviews } from '../data/mockData';
import BackButton from '../components/common/BackButton';

const PanditProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allPandits } = useSelector((state) => state.pandits);
  const [pandit, setPandit] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [activeTab, setActiveTab] = useState('services');

  useEffect(() => {
    const foundPandit = allPandits.find(
      p => p.id?.toString() === id?.toString() || p.id === parseInt(id, 10)
    );
    setPandit(foundPandit || allPandits[0]);
  }, [id, allPandits]);

  if (!pandit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="font-display text-2xl font-bold">Pandit not found</h2>
          <button onClick={() => navigate('/search')} className="btn-primary mt-4">Browse Pandits</button>
        </div>
      </div>
    );
  }

  const panditReviews = reviews.filter(r => r.panditId === pandit.id);
  const tabs = ['services', 'about', 'availability', 'gallery', 'reviews'];

  const handleBookService = (service) => {
    const puja = pujaTypes.find(p => p.id === service.pujaId);
    navigate('/booking', { state: { pandit, service, puja } });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton label="Back to Pandits" fallbackTo="/search" />

        {/* Profile Header */}
        <div className="card-devotional mb-6 overflow-hidden">
          {pandit.coverImage && (
            <div className="h-64 md:h-80 bg-cover bg-center relative" style={{ backgroundImage: `url(${pandit.coverImage})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>
          )}
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={pandit.profileImage}
                alt={pandit.name}
                className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-devotional-gold object-cover shadow-xl -mt-16 md:-mt-20 flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">{pandit.name}</h1>
                  {pandit.verified && <span className="badge bg-green-100 text-green-700">✓ Verified</span>}
                  {pandit.authorized && <span className="badge bg-blue-100 text-blue-700">✓ Authorized</span>}
                  {pandit.onlineAvailable && <span className="badge-saffron">📹 Online</span>}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-3">{pandit.tagline}</p>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(pandit.rating) ? 'text-yellow-400' : 'text-gray-300'}>⭐</span>
                    ))}
                    <span className="ml-2 font-bold text-lg">{pandit.rating}</span>
                    <span className="ml-1 text-gray-500">({pandit.reviews} reviews)</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <span>📍 {pandit.location.city}, {pandit.location.state}</span>
                  <span>🗣️ {pandit.languages.join(', ')}</span>
                  <span>🕉️ {pandit.experience} years experience</span>
                  {pandit.memberSince && <span>📅 Member since {pandit.memberSince}</span>}
                </div>

                <div className="flex flex-wrap gap-2">
                  {pandit.specialization.map((spec, idx) => (
                    <span key={idx} className="badge-gold">{spec}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Pujas', value: `${pandit.totalPujas}+`, icon: '🕉️' },
            { label: 'Avg Rating', value: `${pandit.rating}★`, icon: '⭐' },
            { label: 'Response Time', value: pandit.responseTime, icon: '⚡' },
            { label: 'Experience', value: `${pandit.experience} yrs`, icon: '📿' },
          ].map((stat) => (
            <div key={stat.label} className="card p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
          <nav className="flex flex-wrap gap-4 md:gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-devotional-saffron text-devotional-saffron'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pandit.services.map((service) => {
              const puja = pujaTypes.find(p => p.id === service.pujaId);
              return (
                <div key={service.pujaId} className="card overflow-hidden">
                  {puja?.image && (
                    <div className="h-32 bg-cover bg-center" style={{ backgroundImage: `url(${puja.image})` }} />
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{puja?.icon}</span>
                        <div>
                          <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">{puja?.name}</h3>
                          <p className="text-sm text-gray-500">{puja?.duration}</p>
                        </div>
                      </div>
                      {service.samagriIncluded && (
                        <span className="badge bg-green-100 text-green-700 text-xs">✓ Samagri Included</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{puja?.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-2xl font-bold text-devotional-saffron">₹{service.price}</p>
                      <div className="flex gap-2">
                        <button onClick={() => setSelectedService(selectedService === service.pujaId ? null : service.pujaId)} className="btn-secondary text-sm px-3 py-2">
                          {selectedService === service.pujaId ? 'Hide' : 'Samagri'}
                        </button>
                        <button onClick={() => handleBookService(service)} className="btn-primary text-sm px-4 py-2">
                          Book Now
                        </button>
                      </div>
                    </div>
                    {selectedService === service.pujaId && samagriLists[service.pujaId] && (
                      <ul className="mt-4 p-4 bg-orange-50 dark:bg-gray-700 rounded-lg grid grid-cols-2 gap-1 text-sm">
                        {samagriLists[service.pujaId].map((item, idx) => (
                          <li key={idx} className="flex items-center"><span className="mr-1 text-green-500">✓</span>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="font-display text-xl font-bold mb-4">About</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{pandit.about}</p>
            </div>
            <div className="card p-6 space-y-5">
              {pandit.education && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">🎓 Education</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{pandit.education}</p>
                </div>
              )}
              {pandit.templeAffiliation && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">🏛️ Temple Affiliation</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{pandit.templeAffiliation}</p>
                </div>
              )}
              {pandit.certifications?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">📜 Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {pandit.certifications.map((cert, idx) => (
                      <span key={idx} className="badge bg-purple-100 text-purple-700 text-xs">{cert}</span>
                    ))}
                  </div>
                </div>
              )}
              {pandit.achievements?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🏆 Achievements</h4>
                  <ul className="space-y-1">
                    {pandit.achievements.map((a, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <span className="text-devotional-saffron">★</span>{a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🗣️ Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {pandit.languages.map((lang, idx) => (
                    <span key={idx} className="badge-gold text-xs">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Availability Tab */}
        {activeTab === 'availability' && (
          <div className="card p-8">
            <h3 className="font-display text-2xl font-bold mb-6">Weekly Availability</h3>
            <div className="space-y-3">
              {Object.entries(pandit.availability).map(([day, slots]) => (
                <div key={day} className="flex items-center py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="font-semibold capitalize w-28 text-gray-900 dark:text-white">{day}</span>
                  <div className="flex flex-wrap gap-2">
                    {slots.length > 0 ? slots.map((slot, idx) => (
                      <span key={idx} className="badge-saffron text-xs">{slot}</span>
                    )) : (
                      <span className="text-gray-400 text-sm">Not Available</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            {pandit.gallery?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {pandit.gallery.map((img, idx) => (
                  <div key={idx} className="card overflow-hidden group">
                    <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: `url(${img})` }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-12 text-center">
                <div className="text-5xl mb-3">📷</div>
                <p className="text-gray-500">No gallery photos yet</p>
              </div>
            )}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {panditReviews.length > 0 ? panditReviews.map((review) => (
              <div key={review.id} className="card p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-devotional-gold/20 flex items-center justify-center text-xl font-bold text-devotional-saffron">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{review.userName}</h4>
                      <p className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => <span key={i} className="text-yellow-400">⭐</span>)}
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                {review.verified && <span className="inline-flex mt-2 text-xs text-green-600">✓ Verified Booking</span>}
              </div>
            )) : (
              <div className="card p-12 text-center">
                <div className="text-5xl mb-3">💬</div>
                <h3 className="font-display text-xl font-bold mb-2">No Reviews Yet</h3>
                <p className="text-gray-500">Be the first to review this pandit</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PanditProfile;
