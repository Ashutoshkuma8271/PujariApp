import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { pujaTypes, pandits } from '../data/mockData';

const BhaktDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { bookings } = useSelector((state) => state.bookings);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const upcomingBookings = bookings.filter(b => b.status !== 'completed' && b.status !== 'cancelled');
  const pastBookings = bookings.filter(b => b.status === 'completed');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.name}! 🙏
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your bookings and find pandits for your pujas
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 border-l-4 border-devotional-saffron">
            <div className="text-3xl mb-2">📅</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{upcomingBookings.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Upcoming Bookings</div>
          </div>
          
          <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-l-4 border-green-500">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{pastBookings.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Completed Pujas</div>
          </div>
          
          <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-l-4 border-blue-500">
            <div className="text-3xl mb-2">🙏</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{pujaTypes.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Puja Types</div>
          </div>
          
          <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 border-l-4 border-purple-500">
            <div className="text-3xl mb-2">📿</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{pandits.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Available Pandits</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card mb-8">
          <div className="p-6">
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/search')}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all"
              >
                <div className="text-3xl mb-2">🔍</div>
                <div className="text-sm font-semibold">Find Pandits</div>
              </button>
              
              <button
                onClick={() => navigate('/pujas')}
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all"
              >
                <div className="text-3xl mb-2">🕉️</div>
                <div className="text-sm font-semibold">Browse Pujas</div>
              </button>
              
              <button
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all"
              >
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-sm font-semibold">My Reviews</div>
              </button>
              
              <button
                className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all"
              >
                <div className="text-3xl mb-2">👤</div>
                <div className="text-sm font-semibold">My Profile</div>
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
              Upcoming Bookings
            </h2>
          </div>

          {upcomingBookings.length > 0 ? (
            <div className="space-y-4">
              {upcomingBookings.map((booking) => {
                const pandit = pandits.find(p => p.id === booking.panditId);
                const puja = pujaTypes.find(p => p.id === booking.pujaId);
                
                return (
                  <div key={booking.id} className="card">
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <img
                            src={pandit?.profileImage}
                            alt={pandit?.name}
                            className="w-16 h-16 rounded-full border-2 border-devotional-gold"
                          />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                                {pandit?.name}
                              </h3>
                              <span className={`badge ${getStatusColor(booking.status)} capitalize`}>
                                {booking.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {puja?.icon} {puja?.name}
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Date</span>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {new Date(booking.date).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Time</span>
                                <p className="font-semibold text-gray-900 dark:text-white">{booking.time}</p>
                              </div>
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Location</span>
                                <p className="font-semibold text-gray-900 dark:text-white">{booking.location}</p>
                              </div>
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Amount</span>
                                <p className="font-semibold text-devotional-saffron">₹{booking.amount}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <button className="btn-primary text-sm px-4 py-2">
                            View Details
                          </button>
                          {booking.location === 'Online' && (
                            <button onClick={() => navigate(`/video-call/${booking.id}`)} className="btn-secondary text-sm px-4 py-2">
                              📹 Join Call
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No Upcoming Bookings
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Book a pandit for your next puja
              </p>
              <button onClick={() => navigate('/search')} className="btn-primary">
                Find Pandits
              </button>
            </div>
          )}
        </div>

        {/* Past Bookings */}
        {pastBookings.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Past Bookings
            </h2>
            <div className="space-y-4">
              {pastBookings.map((booking) => {
                const pandit = pandits.find(p => p.id === booking.panditId);
                const puja = pujaTypes.find(p => p.id === booking.pujaId);
                
                return (
                  <div key={booking.id} className="card opacity-75">
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={pandit?.profileImage}
                            alt={pandit?.name}
                            className="w-12 h-12 rounded-full"
                          />
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {pandit?.name} - {puja?.name}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(booking.date).toLocaleDateString('en-IN')} at {booking.time}
                            </p>
                          </div>
                        </div>
                        <button className="text-sm text-devotional-saffron hover:text-devotional-sacred">
                          Write Review ⭐
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BhaktDashboard;
