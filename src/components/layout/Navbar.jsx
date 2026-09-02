import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Search, 
  Sun, 
  Moon, 
  Calendar, 
  ShieldCheck, 
  Award, 
  ChevronDown, 
  Menu, 
  X, 
  LayoutDashboard, 
  LogOut, 
  User
} from 'lucide-react';
import { logout } from '../../features/auth/authSlice';
import { signOut } from '../../services/authService';

const PUJA_CATEGORIES = [
  { name: 'Grih Pravesh & Vastu', path: '/pujas?category=Life Events' },
  { name: 'Vivah & Marriage Puja', path: '/pujas?category=Life Events' },
  { name: 'Rudrabhishek & Shiva', path: '/pujas?category=Religious' },
  { name: 'Satyanarayan Katha', path: '/pujas?category=Religious' },
  { name: 'Maha Lakshmi & Festivals', path: '/pujas?category=Festivals' },
  { name: 'Navagraha Shanti Hawan', path: '/pujas?category=Dosha Nivaran' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pujasDropdownOpen, setPujasDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const { isAuthenticated, user, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const userDropdownRef = useRef(null);
  const pujasDropdownRef = useRef(null);

  // Handle scroll for navbar elevation & blur styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setPujasDropdownOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (pujasDropdownRef.current && !pujasDropdownRef.current.contains(event.target)) {
        setPujasDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Initialize theme
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = async () => {
    await signOut();
    dispatch(logout());
    setUserDropdownOpen(false);
    navigate('/');
  };

  const getDashboardPath = () => {
    if (userType === 'admin') return '/admin';
    if (userType === 'pandit') return '/pandit/dashboard';
    return '/bhakt/dashboard';
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-md border-b border-orange-200/60 dark:border-gray-800 py-3' 
          : 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-orange-100/70 dark:border-gray-800/80 py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo: Lotus Icon + "Pujari App" Wordmark */}
          <Link to="/" className="flex items-center gap-3 group select-none">
            {/* Sacred Orange Lotus Glyph with soft glow */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 dark:from-gray-800 dark:to-gray-900 border border-amber-300/60 dark:border-amber-500/30 flex items-center justify-center text-2xl shadow-xs group-hover:scale-105 group-hover:shadow-warm transition-all duration-300">
              🪷
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display text-2xl sm:text-[26px] font-black tracking-tight bg-gradient-to-r from-devotional-saffron via-orange-600 to-[#C2410C] dark:from-amber-400 dark:via-orange-400 dark:to-amber-300 bg-clip-text text-transparent leading-none">
                Pujari <span className="font-serif italic font-bold text-[#C2410C] dark:text-amber-200">App</span>
              </span>
              <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 tracking-wider uppercase mt-0.5">
                Vedic Heritage & Blessings
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8 font-sans text-[15px] font-semibold">
            
            {/* Home Link */}
            <Link
              to="/"
              className={`relative py-1.5 transition-all ${
                location.pathname === '/'
                  ? 'text-devotional-saffron font-bold'
                  : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron'
              }`}
            >
              <span>Home</span>
              {location.pathname === '/' && (
                <span className="absolute bottom-[-6px] left-0 right-0 h-[2.5px] bg-gradient-to-r from-amber-500 to-orange-600 rounded-full" />
              )}
            </Link>

            {/* Pujas Dropdown */}
            <div className="relative" ref={pujasDropdownRef}>
              <button
                type="button"
                onClick={() => setPujasDropdownOpen(!pujasDropdownOpen)}
                className={`flex items-center gap-1.5 py-1.5 transition-all cursor-pointer ${
                  location.pathname.startsWith('/pujas')
                    ? 'text-devotional-saffron font-bold'
                    : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron'
                }`}
              >
                <span>Sacred Pujas</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${pujasDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {pujasDropdownOpen && (
                <div className="absolute top-full left-0 mt-3 w-72 rounded-2xl bg-white dark:bg-gray-900 border border-orange-200/90 dark:border-gray-700 shadow-2xl py-2.5 z-50 animate-fade-in text-left">
                  <div className="px-4 py-2 border-b border-orange-100 dark:border-gray-800 text-[11px] font-bold uppercase tracking-wider text-devotional-saffron">
                    Popular Sacred Ceremonies
                  </div>
                  {PUJA_CATEGORIES.map((cat, idx) => (
                    <Link
                      key={idx}
                      to={cat.path}
                      className="block px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="border-t border-orange-100 dark:border-gray-800 mt-1.5 pt-2 px-3">
                    <Link
                      to="/pujas"
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-95 transition-all"
                    >
                      <span>View All 40+ Sacred Pujas</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Pujaris Link */}
            <Link
              to="/search"
              className={`py-1.5 transition-all ${
                location.pathname === '/search'
                  ? 'text-devotional-saffron font-bold'
                  : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron'
              }`}
            >
              Vedic Purohits
            </Link>

            {/* How It Works Link */}
            <a
              href="#how-it-works"
              onClick={(e) => {
                if (location.pathname !== '/') {
                  e.preventDefault();
                  navigate('/#how-it-works');
                }
              }}
              className="py-1.5 text-gray-700 dark:text-gray-200 hover:text-devotional-saffron transition-colors"
            >
              How It Works
            </a>

            {/* About Us Link */}
            <Link
              to="/about"
              className={`py-1.5 transition-all ${
                location.pathname === '/about'
                  ? 'text-devotional-saffron font-bold'
                  : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron'
              }`}
            >
              About Us
            </Link>

            {/* Contact Link */}
            <Link
              to="/contact"
              className={`py-1.5 transition-all ${
                location.pathname === '/contact'
                  ? 'text-devotional-saffron font-bold'
                  : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            
            {/* Circular Search Icon Outline Button */}
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 hover:border-devotional-saffron text-gray-700 dark:text-gray-200 hover:text-devotional-saffron flex items-center justify-center transition-all cursor-pointer shadow-xs hover:bg-orange-50/70 dark:hover:bg-gray-800"
              title="Search Pujas & Pujaris"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-devotional-saffron flex items-center justify-center transition-all cursor-pointer shadow-xs hover:bg-orange-50/70 dark:hover:bg-gray-800"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
            </button>

            {/* User Account Controls */}
            {isAuthenticated ? (
              <div className="relative" ref={userDropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-gray-700 bg-orange-50/70 dark:bg-gray-800 hover:border-devotional-saffron transition-all cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-devotional-saffron to-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    {user?.name ? user.name.charAt(0).toUpperCase() : '🙏'}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 max-w-[100px] truncate hidden md:inline">
                    {user?.name || 'Account'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white dark:bg-gray-900 border border-orange-200 dark:border-gray-700 shadow-2xl py-2 z-50 animate-fade-in text-left">
                    <div className="px-4 py-3 border-b border-orange-100 dark:border-gray-800">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.email}</p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 dark:bg-orange-950/80 text-devotional-saffron dark:text-amber-300 border border-orange-200 dark:border-orange-800">
                        {userType === 'admin' ? '⚡ Super Admin' : userType === 'pandit' ? '📿 Vedic Pandit' : '🙏 Devotee'}
                      </span>
                    </div>

                    <div className="py-1.5">
                      <Link
                        to={getDashboardPath()}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-devotional-saffron" />
                        Dashboard
                      </Link>
                      {userType === 'pandit' && (
                        <Link
                          to="/pandit/onboarding"
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                        >
                          <Award className="w-4 h-4 text-devotional-gold" />
                          Pandit Profile
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-orange-100 dark:border-gray-800 pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Unauthenticated State */
              <div className="flex items-center gap-2.5">
                {/* Outlined "Log In" Button */}
                <Link
                  to="/login"
                  className="px-4 sm:px-5 py-2 rounded-xl text-sm font-bold text-devotional-saffron dark:text-amber-400 border-2 border-devotional-saffron/80 dark:border-amber-400/80 hover:bg-devotional-saffron hover:text-white transition-all shadow-xs active:scale-95"
                >
                  Log In
                </Link>

                {/* Solid "Book a Puja" Button (Calendar Icon + Saffron Pill) */}
                <Link
                  to="/booking"
                  className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-devotional-saffron via-[#F97316] to-[#EA580C] hover:brightness-105 shadow-warm hover:shadow-lg transition-all active:scale-95"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Puja</span>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-700 dark:text-gray-200 hover:text-devotional-saffron"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 pt-3 pb-6 space-y-3 animate-fade-in text-left">
          <Link to="/" className="block px-3 py-2 text-base font-bold text-devotional-saffron">Home</Link>
          <Link to="/pujas" className="block px-3 py-2 text-base font-semibold text-gray-700 dark:text-gray-200">Sacred Pujas</Link>
          <Link to="/search" className="block px-3 py-2 text-base font-semibold text-gray-700 dark:text-gray-200">Vedic Purohits</Link>
          <Link to="/about" className="block px-3 py-2 text-base font-semibold text-gray-700 dark:text-gray-200">About Us</Link>
          <Link to="/contact" className="block px-3 py-2 text-base font-semibold text-gray-700 dark:text-gray-200">Contact</Link>
          
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2.5">
            <Link
              to="/booking"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-devotional-saffron to-[#EA580C] shadow-warm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Puja</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
