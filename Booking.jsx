import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createBookingSuccess } from './bookingSlice';
import { samagriLists } from './mockData';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { pandit, service, puja } = location.state || {};

  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    location: 'home',
    address: '',
    notes: '',
    isOnline: false
  });

  if (!pandit || !service || !puja) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold mb-4">Invalid Booking</h2>
          <button onClick={() => navigate('/search')} className="btn-primary">
            Go to Search
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBookingData({
      ...bookingData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newBooking = {
      id: `BK${Date.now()}`,
      panditId: pandit.id,
      pujaId: puja.id,
      date: bookingData.date,
      time: bookingData.time,
      status: 'pending',
      paymentStatus: 'pending',
      amount: service.price,
      location: bookingData.isOnline ? 'Online' : bookingData.location,
      notes: bookingData.notes,
      isOnline: bookingData.isOnline
    };

    dispatch(createBookingSuccess(newBooking));
    
    // Navigate to payment
    navigate('/payment', { state: { booking: newBooking, pandit, puja } });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Complete Your Booking
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card">
              <div className="p-8 space-y-6">
                {/* Pandit & Puja Info */}
                <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img
                      src={pandit.profileImage}
                      alt={pandit.name}
                      className="w-16 h-16 rounded-full border-2 border-devotional-gold"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                        {pandit.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {puja.icon} {puja.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Online/Offline Toggle */}
                {pandit.onlineAvailable && (
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <input
                      type="checkbox"
                      id="isOnline"
                      name="isOnline"
                      checked={bookingData.isOnline}
                      onChange={handleChange}
                      className="h-4 w-4 text-devotional-saffron focus:ring-devotional-saffron border-gray-300 rounded"
                    />
                    <label htmlFor="isOnline" className="font-medium text-gray-900 dark:text-white">
                      📹 I want to attend this puja online via video call
                    </label>
                  </div>
                )}

                {/* Date Selection */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={bookingData.date}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Time *
                  </label>
                  <select
                    id="time"
                    name="time"
                    required
                    value={bookingData.time}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Choose a time slot</option>
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                </div>

                {/* Location/Address (only for offline) */}
                {!bookingData.isOnline && (
                  <>
                    <div>
                      <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Location Type *
                      </label>
                      <select
                        id="location"
                        name="location"
                        value={bookingData.location}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="home">Home</option>
                        <option value="temple">Temple</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Address *
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        required
                        rows="3"
                        value={bookingData.address}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Enter complete address with landmark"
                      />
                    </div>
                  </>
                )}

                {/* Special Instructions */}
                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="3"
                    value={bookingData.notes}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Any specific requirements or requests"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  Booking Summary
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Puja Type</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{puja.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Duration</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{puja.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Samagri</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {service.samagriIncluded ? 'Included' : 'Not Included'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Mode</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {bookingData.isOnline ? '📹 Online' : '🏠 In-Person'}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Puja Charges</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{service.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span className="text-gray-900 dark:text-white">Total Amount</span>
                    <span className="text-devotional-saffron">₹{service.price}</span>
                  </div>
                </div>

                {/* Samagri List */}
                {samagriLists[puja.id] && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Required Samagri:
                    </h4>
                    <div className="max-h-64 overflow-y-auto">
                      <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                        {samagriLists[puja.id].map((item, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {!service.samagriIncluded && (
                      <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">
                        * Please arrange samagri yourself or discuss with pandit
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
