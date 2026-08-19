import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updatePaymentStatus, updateBookingStatus } from '../features/bookings/bookingSlice';
import { payForBooking } from '../services/paymentService';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  
  const { booking, pandit, puja, guestInfo } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  if (!booking || !pandit || !puja) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold mb-4">Invalid Payment</h2>
          <button onClick={() => navigate('/search')} className="btn-primary">
            Go to Search
          </button>
        </div>
      </div>
    );
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      await payForBooking({
        booking,
        customer: user || { name: guestInfo?.name || booking.guestName, email: guestInfo?.email || booking.guestEmail, phone: guestInfo?.phone || booking.guestPhone },
        method: paymentMethod,
      });
    } catch (error) {
      alert(error.message);
      setProcessing(false);
      return;
    }

    dispatch(updatePaymentStatus({ bookingId: booking.id, paymentStatus: 'paid' }));
    dispatch(updateBookingStatus({ bookingId: booking.id, status: 'confirmed' }));
    setProcessing(false);
    navigate('/payment/success', {
      state: { booking: { ...booking, paymentStatus: 'paid', status: 'confirmed' }, pandit, puja }
    });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">💳</div>
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Complete Payment
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Secure payment gateway powered by PanditJi
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="p-8">
                {/* Payment Methods */}
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Select Payment Method
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">📱</div>
                    <div className="text-sm font-semibold">UPI</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">💳</div>
                    <div className="text-sm font-semibold">Card</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">🏦</div>
                    <div className="text-sm font-semibold">Net Banking</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qr')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === 'qr'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">▦</div>
                    <div className="text-sm font-semibold">Scan QR</div>
                  </button>
                </div>

                {/* Payment Form */}
                <form onSubmit={handlePayment} className="space-y-6">
                  <div className="rounded-lg bg-orange-50 dark:bg-gray-700 p-4 text-sm text-gray-700 dark:text-gray-200">
                    {paymentMethod === 'qr' ? 'A secure, dynamic UPI QR code will open in the payment window.' : `Secure ${paymentMethod.toUpperCase()} checkout will open in the Razorpay payment window.`}
                    {' '}Payment details are entered only with the payment provider and are never collected by PanditJi.
                  </div>

                  {/* Security Info */}
                  <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">🔒</span>
                      <div className="text-sm">
                        <p className="font-semibold text-green-800 dark:text-green-200 mb-1">
                          Secure Payment
                        </p>
                        <p className="text-green-700 dark:text-green-300">
                          Your payment information is encrypted and secure. We never store your card details.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing Payment...
                      </span>
                    ) : (
                      `Pay ₹${booking.amount}`
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Mock Payment Notice */}
            <div className="card bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 mt-4">
              <div className="p-4 text-sm text-blue-800 dark:text-blue-200">
                <p className="font-semibold mb-1">ℹ️ Demo Mode</p>
                <p>This is a mock payment interface. No real payment will be processed. Use any dummy details to proceed.</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  Order Summary
                </h3>

                {/* Pandit Info */}
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <img
                    src={pandit.profileImage}
                    alt={pandit.name}
                    className="w-12 h-12 rounded-full border-2 border-devotional-gold"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{pandit.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{puja.name}</p>
                  </div>
                </div>

                {/* Booking Details */}
                <div className="space-y-2 text-sm pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Date</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {new Date(booking.date).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Time</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{booking.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Mode</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {booking.isOnline ? '📹 Online' : '🏠 In-Person'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Booking ID</span>
                    <span className="font-mono text-xs font-semibold text-gray-900 dark:text-white">
                      {booking.id}
                    </span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Puja Charges</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{booking.amount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Platform Fee</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹0</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-devotional-saffron">₹{booking.amount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
