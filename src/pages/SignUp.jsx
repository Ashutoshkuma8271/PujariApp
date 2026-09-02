import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  Mail, 
  Lock, 
  User, 
  Phone, 
  MapPin, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { getAuthErrorMessage, signUp, signInWithGoogle } from '../services/authService';

const SignUp = () => {
  const location = useLocation();
  const initialType = location.state?.userType === 'pandit' ? 'pandit' : 'bhakt';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    confirmPassword: '',
    userType: initialType, // Only 'bhakt' or 'pandit' allowed on signup
    terms: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!formData.terms) {
      toast.error('Please accept the Terms & Spiritual Code of Conduct');
      return;
    }

    setLoading(true);

    try {
      await signUp({
        email: formData.email,
        password: formData.password,
        profile: {
          full_name: formData.name,
          phone: formData.phone,
          city: formData.city,
          user_type: formData.userType, // 'bhakt' or 'pandit'
          authorization_status: formData.userType === 'pandit' ? 'pending' : 'approved',
        }
      });

      toast.success(
        formData.userType === 'pandit'
          ? 'Account created! Please sign in to submit your Acharya credentials.'
          : 'Welcome to Pujari App! Please sign in to book your sacred rituals.'
      );

      navigate('/login', { state: { userType: formData.userType } });
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF2] via-[#FFF8E7] to-[#FFF4D9] dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-md w-full">
        
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-orange-200/90 dark:border-gray-800 shadow-2xl overflow-hidden text-left">
          
          {/* Header */}
          <div className="bg-gradient-to-b from-orange-50/80 to-white dark:from-gray-800/60 dark:to-gray-900 px-6 pt-8 pb-4 text-center border-b border-orange-100 dark:border-gray-800">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-devotional-saffron via-[#F97316] to-[#EA580C] text-2xl shadow-warm text-white mb-3">
              🪷
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Join <span className="text-devotional-saffron">Pujari App</span>
            </h1>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Create an account for sacred ceremonies and verified Acharya bookings
            </p>

            {/* Role Switcher: Strictly Devotee or Pandit */}
            <div className="mt-5 p-1 bg-orange-100/70 dark:bg-gray-800 rounded-2xl flex items-center">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'bhakt' })}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  formData.userType === 'bhakt'
                    ? 'bg-white dark:bg-gray-900 text-devotional-saffron shadow-xs'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <span>🙏</span> Register as Devotee
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'pandit' })}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  formData.userType === 'pandit'
                    ? 'bg-white dark:bg-gray-900 text-devotional-saffron shadow-xs'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <span>📿</span> Register as Pandit
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={formData.userType === 'pandit' ? 'Acharya Ramanuj Shastri' : 'Aarav Sharma'}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765..."
                      className="w-full pl-10 pr-3 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    City
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Varanasi"
                      className="w-full pl-10 pr-3 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Create Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400 cursor-pointer">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    className="mt-0.5 rounded text-devotional-saffron focus:ring-devotional-saffron border-gray-300"
                  />
                  <span>
                    I agree to the Terms of Service and Devotional Code of Purity & Sanctity.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl font-bold text-white text-sm bg-gradient-to-r from-devotional-saffron via-[#F97316] to-[#EA580C] hover:opacity-95 shadow-warm hover:shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Creating Account...' : 'Complete Registration'}
              </button>
            </form>

            <div className="text-center text-xs text-gray-500 pt-3 border-t border-orange-100 dark:border-gray-800">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-devotional-saffron hover:underline">
                Sign In
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SignUp;
