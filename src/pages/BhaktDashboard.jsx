import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Video, 
  Star, 
  Heart, 
  Sparkles, 
  Search, 
  MapPin, 
  Download, 
  ChevronRight,
  ShieldCheck,
  Package
} from 'lucide-react';
import { pujaTypes, pandits } from '../data/mockData';
import BackButton from '../components/common/BackButton';

const BhaktDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { bookings } = useSelector((state) => state.bookings);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [reviewModal, setReviewModal] = useState(null);
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const upcomingBookings = bookings.filter(b => b.status !== 'completed' && b.status !== 'cancelled');
  const pastBookings = bookings.filter(b => b.status === 'completed');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    toast.success('Dhanyawad! Your review & ratings have been posted.', {
      icon: '⭐'
    });
    setReviewModal(null);
    setReviewComment('');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 dark:bg-gray-800 text-devotional-saffron border border-devotional-saffron/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Devotee Portal
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Namaste, {user?.name || 'Devotee'}! 🙏
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track your scheduled pujas, connect with verified purohits, and review ritual blessings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/pujas')} className="btn-secondary text-xs">
              Explore Puja Catalog
            </button>
            <button onClick={() => navigate('/search')} className="btn-primary text-xs shadow-warm">
              Book a Pandit
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="stat-pill text-left border-orange-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-devotional-saffron" />
              <span className="badge bg-orange-100 dark:bg-gray-800 text-devotional-sacred text-[11px]">
                Active
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {upcomingBookings.length}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Upcoming Ceremonies</div>
          </div>

          <div className="stat-pill text-left border-emerald-200 dark:border-emerald-800/40">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span className="badge bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[11px]">
                Completed
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {pastBookings.length + 1}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Blessed Rituals</div>
          </div>

          <div className="stat-pill text-left border-amber-200 dark:border-amber-800/40">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-5 h-5 text-devotional-gold" />
              <span className="badge bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-[11px]">
                Samagri
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">
              100% Pure
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Vedic Certified Samagri</div>
          </div>

          <div className="stat-pill text-left border-purple-200 dark:border-purple-800/40">
            <div className="flex items-center justify-between mb-2">
              <ShieldCheck className="w-5 h-5 text-purple-600" />
              <span className="badge bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-[11px]">
                Guaranteed
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">
              Vedic Pure
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Verified Purohits Only</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-orange-200/80 dark:border-gray-800">
          <nav className="flex space-x-6">
            {[
              { key: 'upcoming', label: `Upcoming Pujas (${upcomingBookings.length})` },
              { key: 'past', label: `Completed History (${pastBookings.length + 1})` },
              { key: 'saved', label: 'Saved Pandits' },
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

        {/* Upcoming Bookings Tab */}
        {activeTab === 'upcoming' && (
          <div className="space-y-4">
            {upcomingBookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingBookings.map((booking) => {
                  const pandit = pandits.find(p => p.id === booking.panditId) || pandits[0];
                  const puja = pujaTypes.find(p => p.id === booking.pujaId) || pujaTypes[0];
                  const isOnline = booking.location?.toLowerCase().includes('online') || booking.mode === 'online';

                  return (
                    <div key={booking.id} className="card card-tilt-3d p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={pandit?.profileImage}
                            alt={pandit?.name}
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-devotional-gold/60 shadow-sm"
                          />
                          <div>
                            <span className="text-xs font-mono text-gray-400">{booking.id}</span>
                            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                              {puja?.name || booking.pujaName || 'Vedic Puja'}
                            </h3>
                            <p className="text-xs text-devotional-temple dark:text-devotional-gold font-semibold">
                              Acharya: {pandit?.name}
                            </p>
                          </div>
                        </div>

                        <span className={`badge ${
                          booking.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs bg-orange-50/60 dark:bg-gray-800/60 p-3 rounded-xl border border-orange-100 dark:border-gray-700">
                        <div>
                          <span className="text-gray-500 block">Date & Muhurat:</span>
                          <strong className="text-gray-900 dark:text-white font-semibold">
                            {booking.date} at {booking.time}
                          </strong>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Mode / Location:</span>
                          <strong className="text-gray-900 dark:text-white font-semibold">
                            {isOnline ? '📹 Online E-Puja HD' : `📍 ${booking.location || 'In-Person Home'}`}
                          </strong>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Dakshina Paid:</span>
                          <strong className="text-devotional-saffron font-bold">₹{booking.amount}</strong>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Samagri Kit:</span>
                          <strong className="text-emerald-600 font-semibold">✓ Arranged by Pandit</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        {isOnline ? (
                          <Link
                            to={`/video-call/${booking.id}`}
                            className="flex-1 btn-primary text-xs py-2.5 flex items-center justify-center gap-1.5 shadow-warm"
                          >
                            <Video className="w-3.5 h-3.5" /> Join Live E-Puja Call
                          </Link>
                        ) : (
                          <button
                            onClick={() => toast.success(`Purohit ${pandit?.name} contact details sent to your SMS!`)}
                            className="flex-1 btn-primary text-xs py-2.5"
                          >
                            Contact Acharya Ji
                          </button>
                        )}
                        <button
                          onClick={() => toast.success(`Receipt for ${booking.id} downloaded.`)}
                          className="p-2.5 btn-secondary text-xs"
                          title="Download Receipt"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-gray-800 text-devotional-saffron mx-auto flex items-center justify-center text-3xl">
                  🪔
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                  No Upcoming Pujas Booked
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                  Bring divine blessings, peace, and prosperity to your home. Book a verified Pandit today.
                </p>
                <button onClick={() => navigate('/search')} className="btn-primary text-sm shadow-warm">
                  Find Verified Pandits
                </button>
              </div>
            )}
          </div>
        )}

        {/* Past Bookings Tab */}
        {activeTab === 'past' && (
          <div className="space-y-4">
            <div className="card p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-100 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1545239351-ef35f43d514b?w=150"
                    alt="Acharya"
                    className="w-12 h-12 rounded-xl object-cover border border-devotional-gold"
                  />
                  <div>
                    <h4 className="font-display font-bold text-gray-900 dark:text-white">
                      Satyanarayan Mahapuja • Acharya Vidyadhar Shastri
                    </h4>
                    <p className="text-xs text-gray-500">Completed on 14 Jan 2024 • Dakshina: ₹3,100</p>
                  </div>
                </div>

                <button
                  onClick={() => setReviewModal({ name: 'Acharya Vidyadhar Shastri', puja: 'Satyanarayan Mahapuja' })}
                  className="btn-secondary text-xs flex items-center gap-1 self-start sm:self-auto"
                >
                  <Star className="w-3.5 h-3.5 text-devotional-gold fill-devotional-gold" /> Write a Review
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Saved Pandits Tab */}
        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pandits.slice(0, 3).map((pandit) => (
              <div key={pandit.id} className="card p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={pandit.profileImage}
                    alt={pandit.name}
                    className="w-12 h-12 rounded-full object-cover border border-devotional-gold"
                  />
                  <div>
                    <h4 className="font-display font-bold text-gray-900 dark:text-white text-sm">
                      {pandit.name}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-devotional-gold">
                      <Star className="w-3 h-3 fill-devotional-gold" />
                      <span>{pandit.rating} ({pandit.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                  {pandit.about}
                </p>
                <Link
                  to={`/pandits/${pandit.id}`}
                  className="w-full btn-primary text-xs py-2 block text-center shadow-warm"
                >
                  Book Ritual →
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Review Modal */}
        {reviewModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="card-devotional max-w-md w-full p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Share Devotional Feedback
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Rate your spiritual experience with <strong>{reviewModal.name}</strong> for {reviewModal.puja}.
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                    Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-2xl transition-transform hover:scale-125"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= rating
                              ? 'text-devotional-gold fill-devotional-gold'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Your Review & Chanting Experience
                  </label>
                  <textarea
                    rows="3"
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share how the rituals and explanations guided your family..."
                    className="input-field"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReviewModal(null)}
                    className="flex-1 btn-secondary text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary text-xs shadow-warm"
                  >
                    Submit Review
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

export default BhaktDashboard;
