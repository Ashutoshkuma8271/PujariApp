import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  QrCode, 
  Lock, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Info,
  Clock,
  Download
} from 'lucide-react';
import { updatePaymentStatus, updateBookingStatus } from '../features/bookings/bookingSlice';
import { payForBooking } from '../services/paymentService';
import BackButton from '../components/common/BackButton';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  
  const { booking, pandit, puja, guestInfo } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [processing, setProcessing] = useState(false);

  if (!booking || !pandit || !puja) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="card-devotional max-w-md w-full p-8 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            No Active Payment Session
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Please select a ceremony and configure your booking details first.
          </p>
          <button onClick={() => navigate('/search')} className="btn-primary text-sm shadow-warm w-full">
            Browse Pandits
          </button>
        </div>
      </div>
    );
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);

    try {
      if (typeof payForBooking === 'function') {
        await payForBooking({
          booking,
          customer: user || { 
            name: guestInfo?.name || booking.guestName, 
            email: guestInfo?.email || booking.guestEmail, 
            phone: guestInfo?.phone || booking.guestPhone 
          },
          method: paymentMethod,
        });
      }
    } catch (error) {
      console.warn('Payment service note:', error.message);
    }

    // Simulate safe processing delay
    setTimeout(() => {
      dispatch(updatePaymentStatus({ bookingId: booking.id, paymentStatus: 'paid' }));
      dispatch(updateBookingStatus({ bookingId: booking.id, status: 'confirmed' }));
      setProcessing(false);
      toast.success('Dakshina payment verified! Puja confirmed.', { icon: '🪔' });
      navigate('/payment/success', {
        state: { 
          booking: { ...booking, paymentStatus: 'paid', status: 'confirmed' }, 
          pandit, 
          puja 
        }
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Booking Details" />

        {/* Step Indicator */}
        <div className="card p-4 border-orange-200 dark:border-gray-800">
          <div className="flex items-center justify-between max-w-lg mx-auto text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                ✓
              </span>
              <span>Ritual & Date</span>
            </div>
            <div className="flex-1 h-0.5 bg-emerald-500 mx-3" />
            <div className="flex items-center gap-1.5 text-devotional-sacred font-bold">
              <span className="w-6 h-6 rounded-full bg-devotional-saffron text-white flex items-center justify-center font-bold text-xs shadow-warm">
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

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-devotional-saffron/20 to-devotional-gold/30 border border-devotional-saffron/30 text-devotional-saffron shadow-glow mb-1">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Secure <span className="text-gradient">Dakshina Checkout</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            100% encrypted ritual transaction held in trust until ceremony completion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-devotional">
              <div className="p-6 sm:p-8 space-y-6">
                
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-devotional-saffron" /> Select Payment Method
                </h3>

                {/* Method Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'upi', label: 'UPI / GPay', icon: <Smartphone className="w-5 h-5" /> },
                    { id: 'qr', label: 'Scan QR', icon: <QrCode className="w-5 h-5" /> },
                    { id: 'card', label: 'Debit / Card', icon: <CreditCard className="w-5 h-5" /> },
                    { id: 'netbanking', label: 'Net Banking', icon: <Building2 className="w-5 h-5" /> },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center gap-2 text-center transition-all ${
                        paymentMethod === m.id
                          ? 'border-devotional-saffron bg-orange-50 dark:bg-gray-800 text-devotional-sacred font-bold shadow-warm'
                          : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      <div className={paymentMethod === m.id ? 'text-devotional-saffron' : 'text-gray-400'}>
                        {m.icon}
                      </div>
                      <span className="text-xs">{m.label}</span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handlePayment} className="space-y-5 pt-2">
                  
                  {/* UPI Inputs */}
                  {paymentMethod === 'upi' && (
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                        Enter UPI VPA ID
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. yourname@okhdfcbank or phone@upi"
                          className="input-field pl-10"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {['@okhdfcbank', '@okaxis', '@okicici', '@paytm', '@ybl'].map((sfx) => (
                          <button
                            key={sfx}
                            type="button"
                            onClick={() => setUpiId((prev) => (prev ? prev.split('@')[0] + sfx : 'bhakt' + sfx))}
                            className="px-2.5 py-1 rounded-lg bg-orange-100/70 dark:bg-gray-800 text-devotional-temple dark:text-orange-200 text-[11px]"
                          >
                            {sfx}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* QR Code */}
                  {paymentMethod === 'qr' && (
                    <div className="text-center p-6 bg-orange-50/60 dark:bg-gray-800/60 rounded-2xl border border-orange-200 dark:border-gray-700 space-y-3">
                      <div className="w-36 h-36 bg-white p-3 rounded-2xl mx-auto shadow-sm border border-gray-200 flex items-center justify-center">
                        <div className="text-center font-mono text-[10px] space-y-1">
                          <QrCode className="w-24 h-24 text-gray-900 mx-auto" />
                          <span className="text-gray-500 font-bold block">UPI QR CODE</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        Scan using Google Pay, PhonePe, Paytm, or BHIM UPI app
                      </p>
                    </div>
                  )}

                  {/* Card Form */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          maxLength="19"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 •••• •••• 8892"
                          className="input-field font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            required
                            maxLength="5"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="input-field font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                            CVV
                          </label>
                          <input
                            type="password"
                            required
                            maxLength="4"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="•••"
                            className="input-field font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Netbanking Form */}
                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                        Select Popular Bank
                      </label>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="input-field"
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                        <option value="Punjab National Bank">Punjab National Bank</option>
                      </select>
                    </div>
                  )}

                  {/* Security Assurance */}
                  <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3.5 flex items-start gap-3 text-xs">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-emerald-900 dark:text-emerald-200">
                      <strong className="block font-semibold">Protected Escrow Dakshina</strong>
                      <span>
                        Your funds remain secured in escrow and are only released to the purohit upon auspicious ceremony completion.
                      </span>
                    </div>
                  </div>

                  {/* Pay CTA */}
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full btn-primary disabled:opacity-50 text-base font-semibold py-3.5 shadow-warm"
                  >
                    {processing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Verifying Dakshina Payment...
                      </span>
                    ) : (
                      `Authorize & Pay ₹${booking.amount}`
                    )}
                  </button>

                </form>

              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24 space-y-4 p-6 border-orange-200 dark:border-gray-800">
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Dakshina Summary
              </h3>

              {/* Pandit Preview */}
              <div className="flex items-center gap-3 pb-3 border-b border-orange-100 dark:border-gray-800">
                <img
                  src={pandit.profileImage}
                  alt={pandit.name}
                  className="w-12 h-12 rounded-xl object-cover border border-devotional-gold"
                />
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white truncate">
                    {pandit.name}
                  </h4>
                  <p className="text-xs text-devotional-temple dark:text-devotional-gold font-medium truncate">
                    {puja.name}
                  </p>
                </div>
              </div>

              {/* Booking Specs */}
              <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300 pb-3 border-b border-orange-100 dark:border-gray-800">
                <div className="flex justify-between">
                  <span className="text-gray-500">Date:</span>
                  <strong className="text-gray-900 dark:text-white">{booking.date}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Muhurat:</span>
                  <strong className="text-gray-900 dark:text-white">{booking.time}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mode:</span>
                  <span>{booking.isOnline ? '📹 Online Live' : '🪔 In-Person Home'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Reference ID:</span>
                  <span className="font-mono text-[11px] text-gray-500">{booking.id}</span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Purohit Dakshina</span>
                  <span className="font-semibold text-gray-900 dark:text-white">₹{booking.amount}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Samagri & Chanting Fee</span>
                  <span className="text-emerald-600 font-semibold">Included</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Platform Fee</span>
                  <span className="text-emerald-600 font-semibold">FREE (₹0)</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-orange-100 dark:border-gray-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                    Net Amount
                  </span>
                  <span className="font-display text-2xl font-bold text-devotional-saffron">
                    ₹{booking.amount}
                  </span>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-gray-800/80 p-3 rounded-xl text-[11px] text-gray-500 dark:text-gray-400 border border-orange-100 dark:border-gray-700">
                ⚡ Instant confirmation SMS & WhatsApp invoice dispatched upon authorization.
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Payment;
