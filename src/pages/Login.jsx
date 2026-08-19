import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { user, userType, authorizationStatus } = await signIn(formData);
      dispatch(loginSuccess({ user, userType, authorizationStatus }));
      localStorage.removeItem('pendingBookingRedirect');
      if (redirectTo === '/booking') {
        navigate('/booking');
      } else if (userType === 'pandit') {
        navigate(authorizationStatus === 'none' ? '/pandit/onboarding' : '/pandit/dashboard');
      } else {
        navigate('/bhakt/dashboard');
      }
    } catch (error) {
      alert(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      localStorage.setItem('pendingBookingRedirect', redirectTo);
      await signInWithGoogle(formData.userType);
    } catch (error) {
      alert(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="text-6xl mb-4">🕉️</div>
          <h2 className="font-display text-4xl font-bold text-gradient">
            Welcome Back
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Sign in to continue to PanditJi
          </p>
        </div>

        {/* Login Form */}
        <div className="card">
          <div className="p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* User Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  I am a
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, userType: 'bhakt' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.userType === 'bhakt'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">🙏</div>
                    <div className="font-semibold">Devotee</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, userType: 'pandit' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.userType === 'pandit'
                        ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="text-3xl mb-2">📿</div>
                    <div className="font-semibold">Pandit</div>
                  </button>
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your email"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter your password"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-devotional-saffron focus:ring-devotional-saffron border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="text-devotional-saffron hover:text-devotional-sacred">
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="flex items-center gap-3 my-6 text-sm text-gray-500">
              <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
              <span>or</span>
              <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
            </div>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue with Google
            </button>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <Link to="/signup" className="text-devotional-saffron font-semibold hover:text-devotional-sacred">
                  Sign up now
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="card bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700">
          <div className="p-4 text-sm">
            <p className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Demo Credentials:
            </p>
            <p className="text-blue-700 dark:text-blue-300">
              Email: demo@panditji.com<br />
              Password: any password
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
