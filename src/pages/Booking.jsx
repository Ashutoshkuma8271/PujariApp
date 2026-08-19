import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createBookingSuccess } from '../features/bookings/bookingSlice';
import { samagriLists } from '../data/mockData';
import { createBooking } from '../services/bookingService';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  
  const initialBooking = location.state || JSON.parse(sessionStorage.getItem('pendingBooking') || 'null');
  const { pandit, service, puja } = initialBooking || {};

  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    location: 'home',
    address: '',
    notes: '',
    isOnline: false
  });

  const [guestInfo, setGuestInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (initialBooking?.bookingData) {
      setBookingData(initialBooking.bookingData);
    }
    if (initialBooking?.guestInfo) {
      setGuestInfo(initialBooking.guestInfo);
    }
  }, [initialBooking]);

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

  const handleGuestChange = (e) => {
    setGuestInfo({ ...guestInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      if (!guestInfo.name || !guestInfo.email || !guestInfo.phone) {
        alert('Please fill in your contact details to book without an account.');
        return;
      }
    }

    const newBooking = {
      id: undefined,
      panditId: pandit.id,
      pujaId: puja.id,
      date: bookingData.date,
      time: bookingData.time,
      status: 'pending',
      paymentStatus: 'pending',
      amount: service.price,
      location: bookingData.isOnline ? 'Online' : bookingData.location,
      notes: bookingData.notes,
      isOnline: bookingData.isOnline,
      address: bookingData.address,
      guestName: guestInfo.name,
      guestEmail: guestInfo.email,
      guestPhone: guestInfo.phone,
    };

    try {
      const persistedBooking = await createBooking({
        userId: user?.id,
        guestInfo: user?.id ? null : guestInfo,
        panditId: pandit.id,
        pujaId: puja.id,
        date: newBooking.date,
        time: newBooking.time,
        amount: newBooking.amount,
        location: newBooking.location,
        address: newBooking.address,
        notes: newBooking.notes,
        isOnline: newBooking.isOnline,
      });
      Object.assign(newBooking, persistedBooking);
    } catch (error) {
      alert(error.message);
      return;
    }

    dispatch(createBookingSuccess(newBooking));
    sessionStorage.removeItem('pendingBooking');
    localStorage.removeItem('pendingBookingRedirect');
    
    navigate('/payment', { state: { booking: newBooking, pandit, puja, guestInfo: user?.id ? null : guestInfo } });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Complete Your Booking
        </h1>
        {!user?.id && (
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            No account needed — book as a guest and pay securely.
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card">
              <div className="p-8 space-y-6">
                <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img
                      src={pandit.profileImage}
                      alt={pandit.name}
                      className="w-16 h-16 rounded-full border-2 border-devotional-gold object-cover"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                        {pandit.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {puja.icon} {puja.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-yellow-400 text-sm">⭐ {pandit.rating}</span>
                        <span className="text-xs text-gray-500">({pandit.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {!user?.id && (
                  <div className="border border-orange-200 dark:border-orange-800 rounded-lg p-5 space-y-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      👤 Your Contact Details
                      <span className="text-xs font-normal text-gray-500">(required for guest booking)</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                        <input id="name" name="name" type="text" required value={guestInfo.name} onChange={handleGuestChange} className="input-field" placeholder="Your full name" />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                        <input id="email" name="email" type="email" required value={guestInfo.email} onChange={handleGuestChange} className="input-field" placeholder="your@email.com" />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone *</label>
                        <input id="phone" name="phone" type="tel" required value={guestInfo.phone} onChange={handleGuestChange} className="input-field" placeholder="+91 9876543210" />
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Already have an account?{' '}
                      <button type="button" onClick={() => {
                        sessionStorage.setItem('pendingBooking', JSON.stringify({ pandit, service, puja, bookingData, guestInfo }));
                        navigate('/login', { state: { redirectTo: '/booking' } });
                      }} className="text-devotional-saffron hover:underline">
                        Sign in instead
                      </button>
                    </p>
                  </div>
                )}

                {pandit.onlineAvailable && (
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <input type="checkbox" id="isOnline" name="isOnline" checked={bookingData.isOnline} onChange={handleChange} className="h-4 w-4 text-devotional-saffron focus:ring-devotional-saffron border-gray-300 rounded" />
                    <label htmlFor="isOnline" className="font-medium text-gray-900 dark:text-white">
                      📹 I want to attend this puja online via video call
                    </label>
                  </div>
                )}

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date *</label>
                  <input type="date" id="date" name="date" required min={new Date().toISOString().split('T')[0]} value={bookingData.date} onChange={handleChange} className="input-field" />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Time *</label>
                  <select id="time" name="time" required value={bookingData.time} onChange={handleChange} className="input-field">
                    <option value="">Choose a time slot</option>
                    {['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {!bookingData.isOnline && (
                  <>
                    <div>
                      <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location Type *</label>
                      <select id="location" name="location" value={bookingData.location} onChange={handleChange} className="input-field">
                        <option value="home">Home</option>
                        <option value="temple">Temple</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Address *</label>
                      <textarea id="address" name="address" required rows="3" value={bookingData.address} onChange={handleChange} className="input-field" placeholder="Enter complete address with landmark" />
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Special Instructions (Optional)</label>
                  <textarea id="notes" name="notes" rows="3" value={bookingData.notes} onChange={handleChange} className="input-field" placeholder="Any specific requirements or requests" />
                </div>

                <div className="flex space-x-4">
                  <button type="button" onClick={() => navigate(-1)} className="flex-1 btn-secondary">Cancel</button>
                  <button type="submit" className="flex-1 btn-primary">Proceed to Payment</button>
                </div>
              </div>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">Booking Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Puja Type</span><span className="font-semibold text-gray-900 dark:text-white">{puja.name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Duration</span><span className="font-semibold text-gray-900 dark:text-white">{puja.duration}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Samagri</span><span className="font-semibold text-gray-900 dark:text-white">{service.samagriIncluded ? 'Included' : 'Not Included'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Mode</span><span className="font-semibold text-gray-900 dark:text-white">{bookingData.isOnline ? '📹 Online' : '🏠 In-Person'}</span></div>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span className="text-gray-900 dark:text-white">Total Amount</span>
                    <span className="text-devotional-saffron">₹{service.price}</span>
                  </div>
                </div>
                {samagriLists[puja.id] && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Required Samagri:</h4>
                    <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1 max-h-48 overflow-y-auto">
                      {samagriLists[puja.id].slice(0, 8).map((item, idx) => (
                        <li key={idx} className="flex items-center"><span className="mr-2">✓</span>{item}</li>
                      ))}
                      {samagriLists[puja.id].length > 8 && <li className="text-gray-400">+ {samagriLists[puja.id].length - 8} more items</li>}
                    </ul>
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
