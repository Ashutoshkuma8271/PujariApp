import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  CheckCircle2, 
  User, 
  Award, 
  ArrowRight, 
  ShieldCheck,
  Flame,
  HelpCircle
} from 'lucide-react';
import { loginSuccess } from '../features/auth/authSlice';
import { getAuthErrorMessage, signIn, signInWithGoogle } from '../services/authService';
import BackButton from '../components/common/BackButton';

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
  const redirectTo = location.state?.redirectTo || localStorage.getItem('pendingBookingRedirect') || '/';

  useEffect(() => {
    if (user?.id) {
      localStorage.removeItem('pendingBookingRedirect');
      if (redirectTo === '/booking') {
        navigate('/booking');
      } else if (user.userType === 'pandit' || formData.userType === 'pandit') {
        const authStatus = user.authorizationStatus || localStorage.getItem('authorizationStatus');
        navigate(authStatus === 'none' ? '/pandit/onboarding' : '/pandit/dashboard');
      } else {
        navigate('/bhakt/dashboard');
      }
    }
  }, [user, redirectTo, navigate, formData.userType]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fillDemo = (type, authStatus = 'approved') => {
    if (type === 'bhakt') {
      setFormData({
        email: 'bhakt.demo@panditji.com',
        password: 'Password@123',
        userType: 'bhakt'
      });
      toast.success('Loaded Devotee credentials!');
    } else {
      setFormData({
        email: authStatus === 'pending' ? 'pandit.pending@panditji.com' : 'pandit.shastri@panditji.com',
        password: 'Password@123',
        userType: 'pandit'
      });
      toast.success(`Loaded Pandit (${authStatus}) credentials!`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please enter your email and password');
      return;
    }
    setLoading(true);

    try {
      const { user, userType, authorizationStatus } = await signIn(formData);
      dispatch(loginSuccess({ user, userType, authorizationStatus }));
      toast.success(`Welcome back, ${user.name || user.email}!`);
      localStorage.removeItem('pendingBookingRedirect');
      if (redirectTo === '/booking') {
        navigate('/booking');
      } else if (userType === 'pandit') {
        navigate(authorizationStatus === 'none' ? '/pandit/onboarding' : '/pandit/dashboard');
      } else {
        navigate('/bhakt/dashboard');
      }
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      localStorage.setItem('pendingBookingRedirect', redirectTo);
      await signInWithGoogle(formData.userType);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50/40 via-amber-50/20 to-transparent dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-md w-full space-y-6">
        
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        {/* Clean Auth Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-orange-200/80 dark:border-gray-800 shadow-xl overflow-hidden">
          
          {/* Top Brand Header */}
          <div className="bg-gradient-to-b from-orange-50/80 to-white dark:from-gray-800/60 dark:to-gray-900 px-6 pt-8 pb-4 text-center border-b border-orange-100 dark:border-gray-800">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-devotional-saffron to-devotional-gold text-2xl shadow-warm text-white mb-3">
              🕉️
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Sign In to <span className="text-gradient">PanditJi</span>
            </h1>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Access your sacred bookings, e-pujas & verified Purohits
            </p>

            {/* Seamless Role Switcher */}
            <div className="mt-5 p-1 bg-orange-100/70 dark:bg-gray-800 rounded-2xl flex items-center">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'bhakt' })}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  formData.userType === 'bhakt'
                    ? 'bg-white dark:bg-gray-900 text-devotional-saffron dark:text-amber-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>🙏</span> Devotee (Bhakt)
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, userType: 'pandit' })}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  formData.userType === 'pandit'
                    ? 'bg-white dark:bg-gray-900 text-devotional-saffron dark:text-amber-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>📿</span> Vedic Pandit
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {/* Google 1-Click Fast Auth */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/80 text-gray-800 dark:text-gray-200 text-sm font-semibold transition-all shadow-xs disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-3 text-xs text-gray-400 uppercase tracking-wider">
              <div className="flex-1 border-t border-gray-200 dark:border-gray-800" />
              <span>or sign in with email</span>
              <div className="flex-1 border-t border-gray-200 dark:border-gray-800" />
            </div>

            {/* Email & Password Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron focus:border-transparent outline-none transition-all"
                    placeholder="devotee@gmail.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-devotional-saffron hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron focus:border-transparent outline-none transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-devotional-saffron to-devotional-sacred text-white text-sm font-bold shadow-warm hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Signing in securely...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Switch to Signup */}
            <div className="pt-2 text-center border-t border-orange-100 dark:border-gray-800">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                New to PanditJi?{' '}
                <Link 
                  to="/signup" 
                  state={{ userType: formData.userType }}
                  className="text-devotional-saffron font-bold hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* 1-Click Fast Demo Fill Box */}
        <div className="p-4 rounded-2xl bg-orange-50/80 dark:bg-gray-800/80 border border-orange-200/80 dark:border-gray-700">
          <div className="flex items-center gap-1.5 mb-2.5 text-xs font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200">
            <Sparkles className="w-4 h-4 text-devotional-saffron" />
            <span>Instant Demo Accounts (One Click)</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('bhakt')}
              className="px-3 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-orange-200 dark:border-gray-600 hover:bg-orange-100/60 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <span>🙏</span> Devotee Demo
            </button>
            <button
              type="button"
              onClick={() => fillDemo('pandit', 'approved')}
              className="px-3 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-orange-200 dark:border-gray-600 hover:bg-orange-100/60 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <span>📿</span> Pandit Demo
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
