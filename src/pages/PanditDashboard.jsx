import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const PanditDashboard = () => {
  const { user, authorizationStatus } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for pandit
  const stats = {
    totalBookings: 156,
    upcomingBookings: 8,
    completedBookings: 142,
    totalEarnings: 234500,
    thisMonthEarnings: 45600,
    rating: 4.8,
    reviews: 156
  };

  const upcomingBookings = [
    {
      id: 'BK001',
      bhaktName: 'Priya Sharma',
      pujaName: 'Grih Pravesh',
      date: '2024-02-15',
      time: '10:00 AM',
      amount: 5100,
      status: 'confirmed'
    },
    {
      id: 'BK002',
      bhaktName: 'Rahul Verma',
      pujaName: 'Satyanarayan Puja',
      date: '2024-02-18',
      time: '11:00 AM',
      amount: 3100,
      status: 'pending'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Authorization Status Banner */}
        {authorizationStatus === 'pending' && (
          <div className="mb-6 card border-2 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20">
            <div className="p-6 flex items-start gap-4">
              <span className="text-3xl">⏳</span>
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">Authorization Pending</h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Your profile is under review. Once authorized, you will appear in search results and can receive bookings.
                </p>
              </div>
            </div>
          </div>
        )}
        {authorizationStatus === 'rejected' && (
          <div className="mb-6 card border-2 border-red-400 bg-red-50 dark:bg-red-900/20">
            <div className="p-6 flex items-start gap-4">
              <span className="text-3xl">❌</span>
              <div>
                <h3 className="font-semibold text-red-800 dark:text-red-200 mb-1">Authorization Rejected</h3>
                <p className="text-sm text-red-700 dark:text-red-300">
                  Please contact support@panditji.com to resolve this issue.
                </p>
              </div>
            </div>
          </div>
        )}
        {authorizationStatus === 'approved' && (
          <div className="mb-6 card border-2 border-green-400 bg-green-50 dark:bg-green-900/20">
            <div className="p-6 flex items-center gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-semibold text-green-800 dark:text-green-200">Authorized Pandit</h3>
                <p className="text-sm text-green-700 dark:text-green-300">Your profile is live and visible to devotees.</p>
              </div>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Namaskar, {user?.name}! 🙏
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your bookings, services, and earnings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">📅</div>
              <span className="badge bg-blue-100 text-blue-700 text-xs">+{stats.upcomingBookings} pending</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.totalBookings}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Total Bookings</div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">💰</div>
              <span className="badge bg-green-100 text-green-700 text-xs">This month</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">₹{stats.thisMonthEarnings.toLocaleString()}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Monthly Earnings</div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">⭐</div>
              <span className="badge bg-yellow-100 text-yellow-700 text-xs">{stats.reviews} reviews</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.rating}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Average Rating</div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">✅</div>
              <span className="badge bg-purple-100 text-purple-700 text-xs">91%</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stats.completedBookings}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Completed</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {['overview', 'bookings', 'services', 'earnings', 'reviews'].map((tab) => (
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
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="card">
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Quick Actions
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all">
                      <div className="text-3xl mb-2">➕</div>
                      <div className="text-sm font-semibold">Add Service</div>
                    </button>
                    <button className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all">
                      <div className="text-3xl mb-2">📅</div>
                      <div className="text-sm font-semibold">Manage Calendar</div>
                    </button>
                    <button className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all">
                      <div className="text-3xl mb-2">👤</div>
                      <div className="text-sm font-semibold">Edit Profile</div>
                    </button>
                    <button className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all">
                      <div className="text-3xl mb-2">💰</div>
                      <div className="text-sm font-semibold">View Payments</div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Upcoming Bookings */}
              <div className="card">
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Upcoming Bookings
                  </h2>
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white">{booking.bhaktName}</h3>
                            <span className={`badge ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                              {booking.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.pujaName} • {new Date(booking.date).toLocaleDateString('en-IN')} at {booking.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-devotional-saffron">₹{booking.amount}</p>
                          <div className="flex space-x-2 mt-2">
                            {booking.status === 'pending' && (
                              <>
                                <button className="text-xs px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600">
                                  Accept
                                </button>
                                <button className="text-xs px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                                  Decline
                                </button>
                              </>
                            )}
                            {booking.status === 'confirmed' && (
                              <button className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                                View Details
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Earnings Chart Placeholder */}
              <div className="card">
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Monthly Earnings Overview
                  </h2>
                  <div className="h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📊</div>
                      <p className="text-gray-600 dark:text-gray-400">Earnings chart coming soon</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other tabs placeholder */}
          {activeTab !== 'overview' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                This section is under development
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PanditDashboard;
