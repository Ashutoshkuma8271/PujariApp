import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  Video, 
  Download, 
  ArrowRight, 
  ShieldCheck, 
  Printer, 
  Phone,
  MessageSquare
} from 'lucide-react';

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { booking, pandit, puja } = location.state || {};

  useEffect(() => {
    // Fire festive celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF9933', '#FFD700', '#FF6B35', '#22C55E']
      });
    } catch (e) {
      // safe fallback
    }
  }, []);

  if (!booking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="card-devotional max-w-md w-full p-8 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            No Active Booking Found
          </h2>
          <button onClick={() => navigate('/')} className="btn-primary text-sm shadow-warm w-full">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const isOnline = booking.isOnline || booking.location === 'Online';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Success Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border-2 border-emerald-400 text-emerald-600 dark:text-emerald-300 shadow-glow mb-2">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> Auspicious Confirmation
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Puja Booking Confirmed! 🙏
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Your sacred ceremony has been scheduled with <strong className="text-gray-900 dark:text-white">{pandit?.name}</strong>. May the divine blessings enrich your household.
          </p>
        </div>

        {/* Booking Card Voucher */}
        <div className="card-devotional overflow-hidden border-2 border-orange-200 dark:border-gray-700">
          {/* Header ribbon */}
          <div className="bg-gradient-to-r from-devotional-saffron to-devotional-sacred p-4 sm:p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold opacity-90 block">
                Official Booking Voucher
              </span>
              <h2 className="font-display text-2xl font-bold">{puja?.name || 'Vedic Ceremony'}</h2>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-xs uppercase tracking-wider opacity-80 block">Booking Reference</span>
              <span className="font-mono text-base font-bold bg-white/20 px-3 py-1 rounded-lg inline-block">
                {booking.id}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Pandit details */}
            <div className="flex items-center gap-4 pb-6 border-b border-orange-100 dark:border-gray-800">
              <img
                src={pandit?.profileImage}
                alt={pandit?.name}
                className="w-16 h-16 rounded-2xl border-2 border-devotional-gold object-cover shadow-sm shrink-0"
              />
              <div className="flex-1">
                <span className="text-xs font-semibold text-devotional-temple dark:text-devotional-gold uppercase tracking-wider block">
                  Assigned Purohit / Acharya
                </span>
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                  {pandit?.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {pandit?.experience || '10+'} years Vedic experience • {pandit?.languages?.join(', ') || 'Sanskrit, Hindi'}
                </p>
              </div>
              <div className="text-right hidden sm:block">
                <span className="badge-gold text-xs">Verified Pandit</span>
              </div>
            </div>

            {/* Ceremony Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-orange-50/60 dark:bg-gray-800/60 rounded-xl border border-orange-100 dark:border-gray-700 space-y-1">
                <span className="text-gray-500 block flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-devotional-saffron" /> Scheduled Date:
                </span>
                <strong className="text-gray-900 dark:text-white text-sm font-semibold block">
                  {new Date(booking.date).toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </strong>
              </div>

              <div className="p-3.5 bg-orange-50/60 dark:bg-gray-800/60 rounded-xl border border-orange-100 dark:border-gray-700 space-y-1">
                <span className="text-gray-500 block flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-devotional-saffron" /> Muhurat Time Slot:
                </span>
                <strong className="text-gray-900 dark:text-white text-sm font-semibold block">
                  {booking.time}
                </strong>
              </div>

              <div className="p-3.5 bg-orange-50/60 dark:bg-gray-800/60 rounded-xl border border-orange-100 dark:border-gray-700 space-y-1">
                <span className="text-gray-500 block flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-devotional-saffron" /> Ceremony Mode & Venue:
                </span>
                <strong className="text-gray-900 dark:text-white text-sm font-semibold block truncate">
                  {isOnline ? '📹 Online E-Puja HD Live' : (booking.address || 'In-Person Venue')}
                </strong>
              </div>

              <div className="p-3.5 bg-orange-50/60 dark:bg-gray-800/60 rounded-xl border border-orange-100 dark:border-gray-700 space-y-1">
                <span className="text-gray-500 block flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Dakshina Paid:
                </span>
                <strong className="text-devotional-saffron text-sm font-bold block">
                  ₹{booking.amount} <span className="text-[11px] text-emerald-600 font-normal">(Receipt Verified)</span>
                </strong>
              </div>
            </div>

            {/* Next steps timeline */}
            <div className="space-y-3 pt-2">
              <h4 className="font-semibold text-xs uppercase tracking-wider text-gray-700 dark:text-gray-300">
                What Happens Next?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-600 dark:text-gray-400">
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 space-y-1">
                  <strong className="block text-gray-900 dark:text-white font-semibold">1. SMS / WhatsApp Slip</strong>
                  <p>Confirmation and auspicious checklist sent to your contact.</p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 space-y-1">
                  <strong className="block text-gray-900 dark:text-white font-semibold">2. Acharya Call</strong>
                  <p>{pandit?.name} will contact you 24h before for Sankalp names.</p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 space-y-1">
                  <strong className="block text-gray-900 dark:text-white font-semibold">3. Ceremony Day</strong>
                  <p>{isOnline ? 'Join HD video link directly' : 'Purohit arrives with blessed samagri'}.</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-orange-100 dark:border-gray-800">
              {isOnline ? (
                <Link
                  to={`/video-call/${booking.id}`}
                  className="flex-1 btn-primary text-xs sm:text-sm py-3 flex items-center justify-center gap-1.5 shadow-warm"
                >
                  <Video className="w-4 h-4" /> Enter Live E-Puja Room
                </Link>
              ) : (
                <Link
                  to="/bhakt/dashboard"
                  className="flex-1 btn-primary text-xs sm:text-sm py-3 flex items-center justify-center gap-1.5 shadow-warm"
                >
                  Go to Devotee Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <button
                onClick={handlePrint}
                className="btn-secondary text-xs sm:text-sm py-3 px-4 flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Print / Save PDF
              </button>

              <Link
                to="/"
                className="btn-outline text-xs sm:text-sm py-3 px-4 text-center text-gray-700 dark:text-gray-300"
              >
                Back to Home
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default PaymentSuccess;
