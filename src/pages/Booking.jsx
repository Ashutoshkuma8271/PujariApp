import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Video, 
  ShieldCheck, 
  Sparkles, 
  User, 
  Mail, 
  Phone, 
  CheckCircle2, 
  FileText, 
  ArrowLeft,
  ChevronRight,
  Package
} from 'lucide-react';
import { createBookingSuccess } from '../features/bookings/bookingSlice';
import { samagriLists } from '../data/mockData';
import { createBooking } from '../services/bookingService';
import BackButton from '../components/common/BackButton';

const TIME_SLOTS = [
  '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', 
  '11:00 AM', '12:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
];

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

  const [submitting, setSubmitting] = useState(false);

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
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="card-devotional max-w-md w-full p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 mx-auto flex items-center justify-center text-2xl">
            🕉️
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            No Active Ritual Selected
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Please choose a Pandit or auspicious Puja ceremony from our catalog before configuring your booking.
          </p>
          <button onClick={() => navigate('/search')} className="w-full btn-primary text-sm shadow-warm">
            Browse Verified Pandits
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleGuestChange = (e) => {
    setGuestInfo(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      if (!guestInfo.name || !guestInfo.email || !guestInfo.phone) {
        toast.error('Please fill in your contact details to proceed with guest booking.');
        return;
      }
    }

    if (!bookingData.date || !bookingData.time) {
      toast.error('Please pick both an auspicious date and a time slot.');
      return;
    }

    if (!bookingData.isOnline && !bookingData.address) {
      toast.error('Please provide complete ceremony venue address.');
      return;
    }

    setSubmitting(true);

    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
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
      if (persistedBooking) {
        Object.assign(newBooking, persistedBooking);
      }
    } catch (error) {
      console.warn('Persist booking fallback in mock mode:', error.message);
    } finally {
      setSubmitting(false);
    }

    dispatch(createBookingSuccess(newBooking));
    sessionStorage.removeItem('pendingBooking');
    localStorage.removeItem('pendingBookingRedirect');
    
    toast.success('Ritual details confirmed! Proceeding to secure Dakshina payment...');
    navigate('/payment', { state: { booking: newBooking, pandit, puja, guestInfo: user?.id ? null : guestInfo } });
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Pandit Profile" fallbackTo="/search" />

        {/* Step Progression Bar */}
        <div className="card p-4 border-orange-200 dark:border-gray-800">
          <div className="flex items-center justify-between max-w-lg mx-auto text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-devotional-sacred">
              <span className="w-6 h-6 rounded-full bg-devotional-saffron text-white flex items-center justify-center font-bold text-xs">
                1
              </span>
              <span>Ritual & Date</span>
            </div>
            <div className="flex-1 h-0.5 bg-orange-200 dark:bg-gray-700 mx-3" />
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 flex items-center justify-center font-bold text-xs">
                2
              </span>
              <span>Dakshina Payment</span>
            </div>
            <div className="flex-1 h-0.5 bg-orange-200 dark:bg-gray-700 mx-3" />
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 flex items-center justify-center font-bold text-xs">
                3
              </span>
              <span>Confirmation</span>
            </div>
          </div>
        </div>

        {/* Page Title */}
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Schedule <span className="text-gradient">{puja.name}</span>
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Choose your auspicious muhurat slot, attendance mode, and ritual preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card-devotional">
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Pandit Banner */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-800 p-4 rounded-2xl border border-orange-200/80 dark:border-gray-700 flex items-center gap-4">
                  <img
                    src={pandit.profileImage}
                    alt={pandit.name}
                    className="w-16 h-16 rounded-2xl border-2 border-devotional-gold object-cover shadow-sm shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="badge-gold text-[10px] uppercase tracking-wider mb-1 inline-block">
                      Selected Purohit
                    </span>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white truncate">
                      {pandit.name}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                      {puja.icon} {puja.name} • {service.duration || '2.5 hrs'}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 block">Dakshina</span>
                    <span className="font-display text-xl font-bold text-devotional-saffron">
                      ₹{service.price}
                    </span>
                  </div>
                </div>

                {/* Guest / Contact info if unauthenticated */}
                {!user?.id && (
                  <div className="border border-orange-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                        <User className="w-4 h-4 text-devotional-saffron" /> Devotee Contact Details
                      </h3>
                      <span className="text-[11px] text-gray-400">Guest Checkout</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guestInfo.name}
                          onChange={handleGuestChange}
                          name="name"
                          className="input-field"
                          placeholder="e.g. Aditi Sharma"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={guestInfo.email}
                          onChange={handleGuestChange}
                          name="email"
                          className="input-field"
                          placeholder="aditi@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={guestInfo.phone}
                          onChange={handleGuestChange}
                          name="phone"
                          className="input-field"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <p className="text-xs text-gray-500">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          sessionStorage.setItem('pendingBooking', JSON.stringify({ pandit, service, puja, bookingData, guestInfo }));
                          navigate('/login', { state: { redirectTo: '/booking' } });
                        }}
                        className="text-devotional-saffron font-semibold hover:underline"
                      >
                        Sign in for 1-click booking
                      </button>
                    </p>
                  </div>
                )}

                {/* Online E-Puja Toggle */}
                {pandit.onlineAvailable && (
                  <div className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    bookingData.isOnline
                      ? 'bg-blue-50/80 dark:bg-blue-950/30 border-blue-300 dark:border-blue-700'
                      : 'bg-orange-50/40 dark:bg-gray-800/40 border-orange-200 dark:border-gray-700'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                        <Video className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="block text-sm text-gray-900 dark:text-white">
                          Live HD E-Puja Video Stream
                        </strong>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Attend this ceremony virtually with high-definition video chant stream
                        </span>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isOnline"
                        checked={bookingData.isOnline}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-devotional-saffron"></div>
                    </label>
                  </div>
                )}

                {/* Date & Time Slot Picker */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="date" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                      Select Auspicious Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={bookingData.date}
                        onChange={handleChange}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                      Select Muhurat Slot *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setBookingData(prev => ({ ...prev, time: slot }))}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                            bookingData.time === slot
                              ? 'border-devotional-saffron bg-devotional-saffron text-white shadow-warm'
                              : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* In-Person Address Fields */}
                {!bookingData.isOnline && (
                  <div className="space-y-4 pt-2 border-t border-orange-100 dark:border-gray-800">
                    <div>
                      <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                        Venue Type *
                      </label>
                      <select
                        id="location"
                        name="location"
                        value={bookingData.location}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="home">Devotee Residence / Home</option>
                        <option value="office">Commercial Office / Workplace</option>
                        <option value="temple">Local Temple Complex</option>
                        <option value="hall">Community Hall / Banquet</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                        Complete Venue Address & Landmark *
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        required
                        rows="2"
                        value={bookingData.address}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="House / Flat No, Street, Landmark, City & Pin Code..."
                      />
                    </div>
                  </div>
                )}

                {/* Special Chanting / Gotra Notes */}
                <div>
                  <label htmlFor="notes" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Gotra, Sankalpa Names & Special Requests (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="2"
                    value={bookingData.notes}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g. Kashyap Gotra, Sankalpa for family health and peace..."
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-orange-100 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex-1 btn-secondary text-sm font-semibold py-3"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-2 btn-primary disabled:opacity-50 text-base font-semibold py-3 shadow-warm"
                  >
                    {submitting ? 'Preparing Dakshina...' : 'Proceed to Payment →'}
                  </button>
                </div>

              </div>
            </form>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24 space-y-4 p-6 border-orange-200 dark:border-gray-800">
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-devotional-gold" /> Booking Summary
              </h3>

              <div className="space-y-3 text-xs text-gray-600 dark:text-gray-300 border-b border-orange-100 dark:border-gray-800 pb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Ceremony:</span>
                  <strong className="text-gray-900 dark:text-white">{puja.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Assigned Acharya:</span>
                  <strong className="text-devotional-temple dark:text-devotional-gold">{pandit.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Duration:</span>
                  <span>{puja.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Samagri:</span>
                  <span className="text-emerald-600 font-semibold">
                    {service.samagriIncluded ? '✓ Included by Priest' : 'Devotee Prepares'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mode:</span>
                  <span>{bookingData.isOnline ? '📹 Online Live' : '🪔 In-Person'}</span>
                </div>
              </div>

              {/* Total Dakshina */}
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  Total Dakshina
                </span>
                <span className="font-display text-2xl font-bold text-devotional-saffron">
                  ₹{service.price}
                </span>
              </div>

              {/* Samagri Preview */}
              {samagriLists[puja.id] && (
                <div className="bg-orange-50/70 dark:bg-gray-800/70 rounded-xl p-3 text-xs space-y-2 border border-orange-100 dark:border-gray-700">
                  <span className="font-bold text-devotional-temple dark:text-devotional-gold flex items-center gap-1">
                    <Package className="w-3.5 h-3.5" /> Essential Samagri List:
                  </span>
                  <ul className="space-y-1 text-[11px] text-gray-600 dark:text-gray-300 max-h-36 overflow-y-auto">
                    {samagriLists[puja.id].slice(0, 6).map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                    {samagriLists[puja.id].length > 6 && (
                      <li className="text-devotional-saffron italic pt-1">
                        + {samagriLists[puja.id].length - 6} additional sacred items included
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Trust Badge */}
              <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-2 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% money-back guarantee if pandit fails to attend.</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Booking;
