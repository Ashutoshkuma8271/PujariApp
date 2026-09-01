import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  Calendar, 
  IndianRupee, 
  Star, 
  CheckCircle2, 
  Clock, 
  Video, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  Plus, 
  UserCheck, 
  TrendingUp, 
  Settings, 
  Phone,
  Eye,
  Check,
  X
} from 'lucide-react';
import { setAuthorizationStatus } from '../features/auth/authSlice';
import BackButton from '../components/common/BackButton';

const INITIAL_PANDIT_SERVICES = [
  { id: 'srv-1', name: 'Satyanarayan Katha', duration: '2.5 hrs', price: 3100, active: true },
  { id: 'srv-2', name: 'Rudrabhishek Puja', duration: '3 hrs', price: 5100, active: true },
  { id: 'srv-3', name: 'Griha Pravesh Sanskar', duration: '4 hrs', price: 7500, active: true },
  { id: 'srv-4', name: 'Maha Mrityunjaya Jaap', duration: '5 hrs', price: 11000, active: false },
  { id: 'srv-5', name: 'Navgrah Shanti', duration: '3 hrs', price: 4500, active: true },
];

const INITIAL_BOOKINGS = [
  {
    id: 'BK-8901',
    bhaktName: 'Priya & Rajesh Sharma',
    phone: '+91 98765 43210',
    pujaName: 'Griha Pravesh Sanskar',
    date: '2024-03-05',
    time: '09:30 AM',
    mode: 'in-person',
    location: 'B-402, Shivalik Residency, Varanasi',
    amount: 7500,
    status: 'confirmed'
  },
  {
    id: 'BK-8902',
    bhaktName: 'Ananya Deshmukh',
    phone: '+91 91234 56780',
    pujaName: 'Rudrabhishek Puja',
    date: '2024-03-08',
    time: '07:00 AM',
    mode: 'online',
    location: 'HD Live Stream Meeting',
    amount: 5100,
    status: 'confirmed'
  },
  {
    id: 'BK-8903',
    bhaktName: 'Vikramaditya Rathore',
    phone: '+91 99887 76655',
    pujaName: 'Satyanarayan Katha',
    date: '2024-03-12',
    time: '05:00 PM',
    mode: 'in-person',
    location: '12 Temple Road, Prayagraj',
    amount: 3100,
    status: 'pending'
  }
];

const PanditDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, authorizationStatus } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('overview');
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [services, setServices] = useState(INITIAL_PANDIT_SERVICES);
  const [newServiceModal, setNewServiceModal] = useState(false);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [newServiceDuration, setNewServiceDuration] = useState('2 hrs');

  const stats = {
    totalBookings: 156,
    upcomingBookings: bookings.filter(b => b.status === 'confirmed').length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
    thisMonthEarnings: 48600,
    totalEarnings: 324500,
    rating: 4.9,
    reviews: 142
  };

  const handleBookingStatus = (id, newStatus) => {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, status: newStatus } : b)
    );
    if (newStatus === 'confirmed') {
      toast.success('Puja booking accepted & devotee notified via SMS/WhatsApp!');
    } else if (newStatus === 'declined') {
      toast.error('Booking request declined.');
    }
  };

  const toggleService = (id) => {
    setServices(prev =>
      prev.map(s => s.id === id ? { ...s, active: !s.active } : s)
    );
    toast.success('Service offering updated.');
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newServiceName || !newServicePrice) {
      toast.error('Please enter name and dakshina amount.');
      return;
    }
    const newSrv = {
      id: `srv-${Date.now()}`,
      name: newServiceName,
      price: parseInt(newServicePrice, 10),
      duration: newServiceDuration,
      active: true
    };
    setServices(prev => [...prev, newSrv]);
    setNewServiceName('');
    setNewServicePrice('');
    setNewServiceModal(false);
    toast.success('New puja service added to your repertoire!');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />
        
        {/* Authorization Status Banner */}
        {authorizationStatus === 'pending' && (
          <div className="card border-2 border-amber-300 dark:border-amber-700 bg-amber-50/80 dark:bg-amber-900/30 p-6 rounded-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-800 text-amber-700 dark:text-amber-200 flex items-center justify-center text-2xl shrink-0">
                  ⏳
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-amber-900 dark:text-amber-100">
                    Vedic Authorization Pending Review
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200 mt-0.5">
                    Your lineage and credentials are under review by our spiritual moderation committee. You can simulate approval instantly via the Admin Portal.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/admin/approvals"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition-all"
                >
                  Open Admin Approval Portal →
                </Link>
                <button
                  onClick={() => {
                    dispatch(setAuthorizationStatus('approved'));
                    localStorage.setItem('authorizationStatus', 'approved');
                    toast.success('Simulated: Pandit status set to APPROVED!');
                  }}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all"
                >
                  Quick Approve
                </button>
              </div>
            </div>
          </div>
        )}

        {authorizationStatus === 'approved' && (
          <div className="card border border-emerald-300 dark:border-emerald-700/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200">
                  Verified Purohit Status
                </span>
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  Your profile is live, verified, and accepting bookings across your verified regions.
                </p>
              </div>
            </div>
            <Link
              to={`/pandits/${user?.id || 'pandit-1'}`}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:underline flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" /> View Public Profile
            </Link>
          </div>
        )}

        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 dark:bg-gray-800 text-devotional-saffron border border-devotional-saffron/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Pandit Acharya Portal
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Namaskar, {user?.name || 'Acharya Ji'}! 🙏
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track upcoming ritual schedules, manage dakshina earnings, and accept booking requests.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/search" className="btn-secondary text-xs">
              Explore Platform
            </Link>
            <button
              onClick={() => setNewServiceModal(true)}
              className="btn-primary text-xs flex items-center gap-1.5 shadow-warm"
            >
              <Plus className="w-3.5 h-3.5" /> Add Puja Service
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="stat-pill text-left border-orange-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-devotional-saffron" />
              <span className="badge bg-orange-100 dark:bg-gray-800 text-devotional-sacred text-[11px]">
                {stats.upcomingBookings} Confirmed
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {stats.totalBookings}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Total Pujas Conducted</div>
          </div>

          <div className="stat-pill text-left border-emerald-200 dark:border-emerald-800/40">
            <div className="flex items-center justify-between mb-2">
              <IndianRupee className="w-5 h-5 text-emerald-600" />
              <span className="badge bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[11px]">
                This Month
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              ₹{stats.thisMonthEarnings.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Dakshina Disbursed</div>
          </div>

          <div className="stat-pill text-left border-amber-200 dark:border-amber-800/40">
            <div className="flex items-center justify-between mb-2">
              <Star className="w-5 h-5 text-devotional-gold fill-devotional-gold" />
              <span className="badge bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-[11px]">
                {stats.reviews} Devotees
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">
              {stats.rating} / 5.0
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Purity & Chant Rating</div>
          </div>

          <div className="stat-pill text-left border-purple-200 dark:border-purple-800/40">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <span className="badge bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-[11px]">
                Top 5%
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">
              ₹{stats.totalEarnings.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Lifetime Dakshina</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-orange-200/80 dark:border-gray-800">
          <nav className="flex space-x-6">
            {[
              { key: 'overview', label: 'Overview & Schedule' },
              { key: 'bookings', label: `Bookings (${bookings.length})` },
              { key: 'services', label: `My Services (${services.length})` },
              { key: 'earnings', label: 'Dakshina & Earnings' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`py-3 px-1 border-b-2 font-medium text-sm transition-all capitalize ${
                  activeTab === tab.key
                    ? 'border-devotional-saffron text-devotional-sacred font-bold'
                    : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upcoming Rituals List */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-devotional-saffron" /> Scheduled Pujas
                  </h2>
                  <span className="text-xs text-gray-500">Auto-synced with calendar</span>
                </div>

                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="card p-5 border-orange-200/70 dark:border-gray-800 hover:border-devotional-saffron transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-bold text-gray-900 dark:text-white">
                              {booking.pujaName}
                            </h3>
                            <span
                              className={`badge ${
                                booking.status === 'confirmed'
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200'
                                  : booking.status === 'declined'
                                  ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
                              }`}
                            >
                              {booking.status.toUpperCase()}
                            </span>
                            <span className="badge bg-orange-100 dark:bg-gray-800 text-devotional-saffron text-[10px]">
                              {booking.mode === 'online' ? '📹 E-Puja' : '🪔 In-Person'}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            Devotee: <strong className="text-gray-900 dark:text-white">{booking.bhaktName}</strong> ({booking.phone})
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="font-display text-lg font-bold text-devotional-saffron">
                            ₹{booking.amount}
                          </div>
                          <div className="text-[11px] text-gray-500 font-mono">
                            {booking.date} • {booking.time}
                          </div>
                        </div>
                      </div>

                      <div className="text-xs text-gray-500 dark:text-gray-400 border-t border-orange-100/60 dark:border-gray-800 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span>📍 {booking.location}</span>
                        <div className="flex items-center gap-2">
                          {booking.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleBookingStatus(booking.id, 'confirmed')}
                                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                              >
                                <Check className="w-3 h-3" /> Accept
                              </button>
                              <button
                                onClick={() => handleBookingStatus(booking.id, 'declined')}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                              >
                                <X className="w-3 h-3" /> Decline
                              </button>
                            </>
                          )}
                          {booking.status === 'confirmed' && booking.mode === 'online' && (
                            <Link
                              to={`/video-call/${booking.id}`}
                              className="px-3 py-1 bg-devotional-saffron hover:bg-devotional-sacred text-white rounded-lg text-xs font-semibold shadow-warm transition-all flex items-center gap-1"
                            >
                              <Video className="w-3 h-3" /> Launch E-Puja HD
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Priest Tools */}
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  Purohit Utilities
                </h2>
                <div className="card-devotional p-6 space-y-4">
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                    Panchang & Muhurat Tool
                  </h3>
                  <div className="bg-orange-50 dark:bg-gray-800 p-3 rounded-xl text-xs space-y-1.5 border border-orange-200 dark:border-gray-700">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tithi Today:</span>
                      <strong className="text-gray-900 dark:text-white">Shukla Paksha Dashami</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Nakshatra:</span>
                      <strong className="text-gray-900 dark:text-white">Rohini (Auspicious)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Abhijit Muhurat:</span>
                      <strong className="text-emerald-600 font-semibold">11:45 AM - 12:35 PM</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Rahu Kaal:</span>
                      <strong className="text-red-600 font-semibold">03:00 PM - 04:30 PM</strong>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      onClick={() => toast.success('Custom Muhurat report generated and copied to clipboard!')}
                      className="w-full btn-secondary text-xs py-2"
                    >
                      Generate Devotee Muhurat Slip
                    </button>
                    <Link
                      to="/admin/approvals"
                      className="w-full px-3 py-2 rounded-xl text-xs font-semibold border border-orange-300 dark:border-gray-700 text-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-800 block text-center transition-colors"
                    >
                      Admin Verification Portal Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                All Ritual Bookings & Requests
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="card p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-gray-400">{booking.id}</span>
                      <h4 className="font-display font-bold text-base text-gray-900 dark:text-white">
                        {booking.pujaName}
                      </h4>
                    </div>
                    <span className="font-display font-bold text-devotional-saffron text-base">
                      ₹{booking.amount}
                    </span>
                  </div>

                  <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1 bg-orange-50/50 dark:bg-gray-800/50 p-2.5 rounded-lg">
                    <div><strong>Devotee:</strong> {booking.bhaktName}</div>
                    <div><strong>Date & Time:</strong> {booking.date} at {booking.time}</div>
                    <div><strong>Format:</strong> {booking.mode === 'online' ? '📹 E-Puja Video' : '🪔 In-Person Home Ritual'}</div>
                  </div>

                  <div className="pt-2">
                    {booking.status === 'confirmed' ? (
                      <div className="flex gap-2">
                        {booking.mode === 'online' && (
                          <Link
                            to={`/video-call/${booking.id}`}
                            className="flex-1 btn-primary text-xs py-2 text-center"
                          >
                            Start Video Stream
                          </Link>
                        )}
                        <button
                          onClick={() => toast.success(`Calling ${booking.bhaktName} on ${booking.phone}...`)}
                          className="px-3 py-2 btn-secondary text-xs"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleBookingStatus(booking.id, 'confirmed')}
                          className="btn-primary text-xs py-1.5"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleBookingStatus(booking.id, 'declined')}
                          className="btn-secondary text-xs py-1.5"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Services */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  Active Puja Offerings
                </h2>
                <p className="text-xs text-gray-500">Toggle active pujas or configure your recommended dakshina</p>
              </div>
              <button
                onClick={() => setNewServiceModal(true)}
                className="btn-primary text-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add New Puja
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className={`card p-5 flex flex-col justify-between transition-all ${
                    srv.active ? 'border-orange-200 dark:border-gray-700' : 'opacity-60 bg-gray-50 dark:bg-gray-800'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-mono">{srv.duration}</span>
                      <span
                        className={`badge text-[10px] ${
                          srv.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {srv.active ? 'OFFERING ACTIVE' : 'PAUSED'}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                      {srv.name}
                    </h3>
                    <div className="font-display text-xl font-bold text-devotional-saffron">
                      ₹{srv.price} <span className="text-xs font-sans text-gray-400 font-normal">dakshina</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-orange-100/60 dark:border-gray-800 mt-4 flex items-center justify-between">
                    <button
                      onClick={() => toggleService(srv.id)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                        srv.active
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      }`}
                    >
                      {srv.active ? 'Pause Offering' : 'Activate Offering'}
                    </button>
                    <button
                      onClick={() => toast.success(`Dakshina rates updated for ${srv.name}`)}
                      className="text-xs text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                    >
                      Edit Price
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Earnings */}
        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="card p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Dakshina Disbursement & Bank Settlement
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">Available for Payout</span>
                  <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                    ₹18,500
                  </div>
                  <button
                    onClick={() => toast.success('Withdrawal request of ₹18,500 initiated to registered UPI account!')}
                    className="mt-3 w-full py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Withdraw to UPI
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                  <span className="text-xs text-amber-800 dark:text-amber-300 font-medium">Under Clearance</span>
                  <div className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                    ₹7,500
                  </div>
                  <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-2">Clears upon puja completion</p>
                </div>

                <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800">
                  <span className="text-xs text-devotional-sacred font-medium">Total Lifetime Earnings</span>
                  <div className="font-display text-2xl font-bold text-devotional-sacred mt-1">
                    ₹3,24,500
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2">Zero platform deduction policy</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Add Service */}
        {newServiceModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="card-devotional max-w-md w-full p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Add New Puja Service
              </h3>
              <form onSubmit={handleAddService} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Puja / Sanskar Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newServiceName}
                    onChange={(e) => setNewServiceName(e.target.value)}
                    placeholder="e.g. Mahalakshmi Havan"
                    className="input-field"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                      Dakshina (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min="500"
                      value={newServicePrice}
                      onChange={(e) => setNewServicePrice(e.target.value)}
                      placeholder="e.g. 3500"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                      Duration
                    </label>
                    <select
                      value={newServiceDuration}
                      onChange={(e) => setNewServiceDuration(e.target.value)}
                      className="input-field"
                    >
                      <option value="1.5 hrs">1.5 hrs</option>
                      <option value="2 hrs">2 hrs</option>
                      <option value="3 hrs">3 hrs</option>
                      <option value="4 hrs">4 hrs</option>
                      <option value="5+ hrs">5+ hrs</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewServiceModal(false)}
                    className="flex-1 btn-secondary text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary text-xs shadow-warm"
                  >
                    Add Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PanditDashboard;
