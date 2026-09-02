import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { loginSuccess } from '../features/auth/authSlice';
import { getAuthErrorMessage, signIn, signInWithGoogle } from '../services/authService';

const Login = () => {
  const location = useLocation();
  const initialUserType = location.state?.userType === 'pandit' ? 'pandit' : 'bhakt';
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: initialUserType
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const userType = useSelector((state) => state.auth.userType);
  const redirectTo = location.state?.redirectTo || localStorage.getItem('pendingBookingRedirect') || '/';

  useEffect(() => {
    if (user?.id) {
      localStorage.removeItem('pendingBookingRedirect');
      if (redirectTo === '/booking') {
        navigate('/booking');
      } else if (userType === 'admin' || user.userType === 'admin') {
        navigate('/admin');
      } else if (userType === 'pandit' || user.userType === 'pandit') {
        navigate('/pandit/dashboard');
      } else {
        navigate('/');
      }
    }
  }, [user, userType, redirectTo, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please enter your email and password');
      return;
    }
    setLoading(true);

    try {
      const { user: authUser, userType: detectedType, authorizationStatus } = await signIn(formData);
      dispatch(loginSuccess({ user: authUser, userType: detectedType, authorizationStatus }));
      toast.success(`Welcome back, ${authUser.name || authUser.email}!`);
      localStorage.removeItem('pendingBookingRedirect');

      if (redirectTo === '/booking') {
        navigate('/booking');
      } else if (detectedType === 'admin') {
        navigate('/admin');
      } else if (detectedType === 'pandit') {
        navigate('/pandit/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF2] via-[#FFF8E7] to-[#FFF4D9] dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-md w-full">
        
        {/* Auth Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-orange-200/90 dark:border-gray-800 shadow-2xl overflow-hidden text-left">
          
          {/* Header */}
          <div className="bg-gradient-to-b from-orange-50/80 to-white dark:from-gray-800/60 dark:to-gray-900 px-6 pt-8 pb-4 text-center border-b border-orange-100 dark:border-gray-800">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-devotional-saffron via-[#F97316] to-[#EA580C] text-2xl shadow-warm text-white mb-3">
              🪷
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Sign In to <span className="text-devotional-saffron">Pujari App</span>
            </h1>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Access your sacred bookings, live e-pujas & verified Purohits
            </p>

            {/* Devotee / Pandit Selection */}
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
                <span>🙏</span> Devotee (Bhakt)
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
                <span>📿</span> Vedic Pandit
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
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
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-devotional-saffron outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-xs font-bold text-devotional-saffron hover:underline">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-devotional-saffron outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl font-bold text-white text-sm bg-gradient-to-r from-devotional-saffron via-[#F97316] to-[#EA580C] hover:opacity-95 shadow-warm hover:shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>

            {/* Signup Link */}
            <div className="text-center text-xs text-gray-500 pt-2">
              Don't have an account yet?{' '}
              <Link to="/signup" className="font-bold text-devotional-saffron hover:underline">
                Create Devotee or Pandit Account
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;
