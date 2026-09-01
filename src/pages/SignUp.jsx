import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { loginSuccess } from '../features/auth/authSlice';
import { getAuthErrorMessage, signInWithGoogle, signUp } from '../services/authService';
import BackButton from '../components/common/BackButton';

const SignUp = () => {
  const location = useLocation();
  const initialUserType = location.state?.userType === 'pandit' ? 'pandit' : 'bhakt';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: initialUserType,
    city: 'Varanasi',
    state: 'Uttar Pradesh'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const redirectTo = location.state?.redirectTo || localStorage.getItem('pendingBookingRedirect') || '/';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match. Please re-enter.');
      return;
    }

    setLoading(true);

    try {
      const data = await signUp({
        email: formData.email,
        password: formData.password,
        profile: {
          full_name: formData.name,
          phone: formData.phone,
          city: formData.city,
          state: formData.state,
          user_type: formData.userType,
        },
      });

      if (!data.session) {
        toast.success('Account created! Please check your email inbox to verify, then sign in.', {
          duration: 5000
        });
        setLoading(false);
        navigate('/login');
        return;
      }

      dispatch(
        loginSuccess({
          user: {
            id: data.user.id,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            city: formData.city,
            state: formData.state,
            authorizationStatus: formData.userType === 'pandit' ? 'none' : 'none',
          },
          userType: formData.userType,
          authorizationStatus: formData.userType === 'pandit' ? 'none' : 'none',
        })
      );
      toast.success(`Welcome to PanditJi, ${formData.name}!`);
      localStorage.removeItem('pendingBookingRedirect');
      setLoading(false);
      if (formData.userType === 'pandit') {
        navigate('/pandit/onboarding');
      } else {
        navigate(redirectTo === '/booking' ? '/booking' : '/bhakt/dashboard');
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
      <div className="max-w-xl w-full space-y-6">
        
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
              Join <span className="text-gradient">PanditJi</span> Community
            </h1>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Book authentic Vedic ceremonies or register as a certified Purohit
            </p>

            {/* Role Switcher */}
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
                <span>📿</span> Register as Pandit
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            
            {/* Google Fast Sign Up */}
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
              <span>Sign up with Google</span>
            </button>

            <div className="flex items-center gap-3 text-xs text-gray-400 uppercase tracking-wider">
              <div className="flex-1 border-t border-gray-200 dark:border-gray-800" />
              <span>or sign up with details</span>
              <div className="flex-1 border-t border-gray-200 dark:border-gray-800" />
            </div>

            {/* Registration Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              
              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                      placeholder={formData.userType === 'pandit' ? 'Pt. Rajesh Sharma' : 'Amitabh Verma'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* City / Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    City / Sacred Region
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                      placeholder="Varanasi, Delhi, etc."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    State
                  </label>
                  <input
                    name="state"
                    type="text"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                    placeholder="Uttar Pradesh"
                  />
                </div>
              </div>

              {/* Passwords */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Password (min 6) *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-devotional-saffron outline-none"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-devotional-saffron to-devotional-sacred text-white text-sm font-bold shadow-warm hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Creating your account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Free Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Switch to Sign In */}
            <div className="pt-2 text-center border-t border-orange-100 dark:border-gray-800">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  state={{ userType: formData.userType }}
                  className="text-devotional-saffron font-bold hover:underline"
                >
                  Sign In here
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SignUp;
