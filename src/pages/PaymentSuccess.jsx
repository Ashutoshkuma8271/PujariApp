import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { booking, pandit, puja } = location.state || {};

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold mb-4">No booking found</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Animation */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <span className="text-6xl">✅</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Your puja has been successfully booked
          </p>
        </div>

        {/* Booking Details */}
        <div className="card mb-6">
          <div className="p-8 space-y-6">
            <div className="text-center pb-6 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Booking ID</p>
              <p className="font-mono text-lg font-bold text-devotional-saffron">{booking.id}</p>
            </div>

            {/* Pandit Info */}
            <div className="flex items-center space-x-4 pb-6 border-b border-gray-200 dark:border-gray-700">
              <img
                src={pandit?.profileImage}
                alt={pandit?.name}
                className="w-20 h-20 rounded-full border-4 border-devotional-gold"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                  {pandit?.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {puja?.icon} {puja?.name}
                </p>
              </div>
            </div>

            {/* Booking Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {new Date(booking.date).toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time</p>
                <p className="font-semibold text-gray-900 dark:text-white">{booking.time}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Location</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {booking.isOnline ? '📹 Online Video Call' : `🏠 ${booking.location}`}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Amount Paid</p>
                <p className="font-semibold text-devotional-saffron text-xl">₹{booking.amount}</p>
              </div>
            </div>

            {/* Payment Status */}
            <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">💳</span>
                <div>
                  <p className="font-semibold text-green-800 dark:text-green-200">
                    Payment Successful
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Your payment has been processed successfully
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="card mb-6">
          <div className="p-6">
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              What's Next?
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="text-xl">📧</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Confirmation Email</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    We've sent a confirmation email with all the details
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-xl">📱</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Pandit Will Contact You</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {pandit?.name} will reach out to confirm the booking
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-xl">🔔</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Reminders</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    We'll send you reminders before the puja
                  </p>
                </div>
              </li>
              {booking.isOnline && (
                <li className="flex items-start space-x-3">
                  <span className="text-xl">📹</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Video Call Link</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Join link will be available in your dashboard
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          {isAuthenticated ? (
            <button onClick={() => navigate('/bhakt/dashboard')} className="flex-1 btn-primary">
              View My Bookings
            </button>
          ) : (
            <button onClick={() => navigate('/signup')} className="flex-1 btn-primary">
              Create Account to Track Bookings
            </button>
          )}
          <button onClick={() => navigate('/')} className="flex-1 btn-secondary">
            Go to Home
          </button>
        </div>

        {/* Share Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Share your experience with friends and family
          </p>
          <div className="flex justify-center space-x-3">
            <button className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
              📘
            </button>
            <button className="p-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
              💬
            </button>
            <button className="p-3 bg-blue-400 text-white rounded-full hover:bg-blue-500 transition-colors">
              🐦
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
