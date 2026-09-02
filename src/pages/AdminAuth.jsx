import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  Eye, 
  EyeOff, 
  KeyRound, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { 
  getRegisteredAdmin, 
  registerSingleAdmin, 
  signIn,
  DEFAULT_ADMIN_EMAIL 
} from '../services/authService';
import { loginSuccess } from '../features/auth/authSlice';

const AdminAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, userType, isAuthenticated } = useSelector((state) => state.auth);

  // Check if an admin already exists in the system
  const [registeredAdmin, setRegisteredAdmin] = useState(getRegisteredAdmin());
  // Mode: if admin exists, default to 'login', else 'signup'
  const [mode, setMode] = useState(registeredAdmin ? 'login' : 'signup');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    securityCode: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already logged in as Admin, redirect directly to dashboard
    if (isAuthenticated && userType === 'admin') {
      navigate('/admin');
    }
    setRegisteredAdmin(getRegisteredAdmin());
  }, [isAuthenticated, userType, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdminSignup = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill in all mandatory fields');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const newAdmin = registerSingleAdmin({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      toast.success('Admin account created successfully! You are now logged in as Platform SuperAdmin.');
      dispatch(loginSuccess({
        user: newAdmin,
        userType: 'admin',
        authorizationStatus: 'approved'
      }));
      navigate('/admin');
    } catch (err) {
      toast.error(err.message || 'Failed to register admin');
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please enter admin email and password');
      return;
    }

    setLoading(true);
    try {
      const { user: adminUser, userType: type, authorizationStatus } = await signIn({
        email: formData.email,
        password: formData.password,
        userType: 'admin',
      });

      if (type !== 'admin') {
        throw new Error('This account does not have Administrator privileges.');
      }

      dispatch(loginSuccess({
        user: adminUser,
        userType: 'admin',
        authorizationStatus: 'approved'
      }));

      toast.success(`Welcome back to Admin Panel, ${adminUser.name}!`);
      navigate('/admin');
    } catch (err) {
      toast.error(err.message || 'Admin authentication failed');
      setLoading(false);
    }
  };

  const fillDefaultDemo = () => {
    if (registeredAdmin) {
      setFormData({
        ...formData,
        email: registeredAdmin.email,
        password: registeredAdmin.password || 'Admin@123',
      });
      toast.success('Loaded registered admin credentials');
    } else {
      setFormData({
        ...formData,
        email: DEFAULT_ADMIN_EMAIL,
        password: 'Admin@123',
      });
      toast.success('Loaded default superadmin credentials');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-900 dark:bg-stone-950 text-white selection:bg-amber-500">
      <div className="max-w-md w-full space-y-6">

        {/* Card Container */}
        <div className="bg-gray-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left">
          
          {/* Subtle glowing ambient */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="text-center pb-6 border-b border-gray-800">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white text-2xl shadow-lg mb-3">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="inline-block px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-2">
              Single-Admin Authority Portal
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {mode === 'signup' ? 'Admin Initial Registration' : 'Admin Panel Sign In'}
            </h1>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              {mode === 'signup'
                ? 'Register the sole Platform Administrator account. Only one administrator can be configured.'
                : 'Secure administrative access to oversee Pujaris, live bookings, Dakshina escrow, and platform catalogs.'}
            </p>
          </div>

          {/* Registration Notice / Toggle State */}
          <div className="mt-6">
            {registeredAdmin ? (
              <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-300">Single Administrator Registered</p>
                  <p className="text-gray-300 mt-0.5">
                    Platform Master Admin: <span className="font-mono text-amber-400 font-bold">{registeredAdmin.email}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-xs text-emerald-200">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-300">No Admin Registered Yet</p>
                  <p className="text-gray-300 mt-0.5">
                    Complete the signup below to claim and establish the singular Platform Admin account.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── MODE SWITCH (if permitted) ── */}
          <div className="flex border-b border-gray-800 mt-6 mb-6">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider text-center transition-all border-b-2 cursor-pointer ${
                mode === 'login'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              Admin Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                if (registeredAdmin) {
                  toast.error('An Admin is already registered. Only 1 Admin account is permitted on this platform.');
                } else {
                  setMode('signup');
                }
              }}
              className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider text-center transition-all border-b-2 cursor-pointer ${
                mode === 'signup'
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              First-Time Setup {registeredAdmin && '(Locked)'}
            </button>
          </div>

          {/* ── FORM ── */}
          {mode === 'signup' ? (
            <form onSubmit={handleAdminSignup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Admin Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Master Administrator"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Official Admin Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@pujariapp.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Admin Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-gray-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
              >
                {loading ? 'Registering Single Admin...' : 'Create Sole Admin & Access Panel →'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Administrator Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@pujariapp.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-gray-800 border border-gray-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-white text-sm outline-none transition-all placeholder:text-gray-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={fillDefaultDemo}
                  className="text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer"
                >
                  ⚡ Autofill Admin Credentials
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-gray-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
              >
                {loading ? 'Authenticating Admin...' : 'Sign In to Admin Dashboard →'}
              </button>
            </form>
          )}

          {/* Footer security badge */}
          <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-center gap-2 text-gray-500 text-xs text-center">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <span>Encrypted Multi-Role Governance Engine</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminAuth;
