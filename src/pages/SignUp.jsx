import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { getAuthErrorMessage, signInWithGoogle, signUp } from '../services/authService';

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
    city: '',
    state: ''
  });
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
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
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
      alert('Account created. Please check your email to confirm your account, then sign in.');
      setLoading(false);
      navigate('/login');
      return;
    }

    dispatch(loginSuccess({ user: { id: data.user.id, name: formData.name, email: formData.email, phone: formData.phone, city: formData.city, state: formData.state, authorizationStatus: formData.userType === 'pandit' ? 'none' : 'none' }, userType: formData.userType, authorizationStatus: formData.userType === 'pandit' ? 'none' : 'none' }));
    localStorage.removeItem('pendingBookingRedirect');
    setLoading(false);
    if (formData.userType === 'pandit') {
      navigate('/pandit/onboarding');
    } else {
      navigate(redirectTo === '/booking' ? '/booking' : '/bhakt/dashboard');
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
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="text-6xl mb-4">🕉️</div>
          <h2 className="font-display text-4xl font-bold text-gradient">
            Join PanditJi
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Create your account to get started
          </p>
        </div>

        {/* Signup Form */}
        <div className="card">
          <div className="p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* User Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  I want to register as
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
                    <div className="font-semibold">Devotee (Bhakt)</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Book pandits for pujas</div>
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
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Offer puja services</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+91 9876543210"
                  />
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Bhopal"
                  />
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Password *
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Create password"
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirm Password *
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Confirm password"
                  />
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 mt-1 text-devotional-saffron focus:ring-devotional-saffron border-gray-300 rounded"
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  I agree to the{' '}
                  <a href="#" className="text-devotional-saffron hover:text-devotional-sacred">
                    Terms and Conditions
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-devotional-saffron hover:text-devotional-sacred">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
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

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <Link to="/login" className="text-devotional-saffron font-semibold hover:text-devotional-sacred">
                  Sign in here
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
