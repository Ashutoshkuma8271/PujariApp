import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Flame, 
  Search, 
  MapPin, 
  Calendar, 
  Sparkles, 
  User, 
  ChevronDown, 
  LogOut, 
  LayoutDashboard, 
  BookOpen, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  ShieldCheck,
  PhoneCall,
  Award,
  Heart
} from 'lucide-react';
import { logout } from '../../features/auth/authSlice';
import { signOut } from '../../services/authService';

const CITIES = [
  'All Cities',
  'Varanasi',
  'Ayodhya',
  'Haridwar',
  'Mathura',
  'Ujjain',
  'Bhopal',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru'
];

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark') || 
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [isScrolled, setIsScrolled] = useState(false);

  const { isAuthenticated, user, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const cityRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close dropdowns on outside click
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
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

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setCityDropdownOpen(false);
    navigate('/search', { state: { location: city === 'All Cities' ? '' : city } });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Puja Catalog', path: '/pujas' },
    { name: 'Find Pandits', path: '/search' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Auspicious Announcement Bar */}
      <div className="bg-gradient-to-r from-devotional-saffron via-devotional-sacred to-amber-600 text-white text-xs font-medium py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="font-semibold text-amber-200">Shubh Muhurat 2026:</span>
            <span className="hidden sm:inline">Book Verified Acharyas with 100% Dakshina Escrow Protection</span>
            <span className="sm:hidden">Book Verified Purohits with Escrow</span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs font-normal">
            <span className="flex items-center gap-1 opacity-90">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-200" /> Gurukul Certified
            </span>
            <span className="opacity-40">|</span>
            <Link to="/contact" className="hover:text-amber-200 transition-colors flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> 24/7 Devotee Helpline
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md border-b border-orange-200/60 dark:border-gray-800 py-2.5' 
          : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-orange-100 dark:border-gray-800 py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo & Tagline */}
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-devotional-saffron to-devotional-gold p-0.5 shadow-warm flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full bg-white dark:bg-gray-950 rounded-[14px] flex items-center justify-center">
                    <span className="text-xl">🕉️</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-2xl font-bold tracking-tight text-gray-950 dark:text-white leading-none group-hover:text-devotional-saffron transition-colors">
                    Pandit<span className="text-gradient">Ji</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-devotional-sacred dark:text-amber-400 mt-0.5">
                    Vedic Purohit Network
                  </span>
                </div>
              </Link>

              {/* City Selection Dropdown (Desktop) */}
              <div className="hidden lg:relative lg:block" ref={cityRef}>
                <button
                  type="button"
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-orange-50/80 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-orange-200/80 dark:border-gray-700 hover:border-devotional-saffron hover:bg-orange-100/60 dark:hover:bg-gray-700 transition-all cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-devotional-saffron" />
                  <span>{selectedCity}</span>
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </button>

                {cityDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-48 rounded-2xl bg-white dark:bg-gray-900 border border-orange-200/80 dark:border-gray-700 shadow-xl py-2 z-50 animate-fade-in">
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      Select Sacred City
                    </div>
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => handleCitySelect(city)}
                        className={`w-full text-left px-3.5 py-1.5 text-xs font-medium transition-colors flex items-center justify-between ${
                          selectedCity === city 
                            ? 'bg-orange-50 dark:bg-gray-800 text-devotional-saffron font-bold' 
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/60'
                        }`}
                      >
                        <span>{city}</span>
                        {selectedCity === city && <span className="text-devotional-saffron text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all relative ${
                      isActive
                        ? 'text-devotional-saffron bg-orange-50/90 dark:bg-gray-800 dark:text-amber-400 font-bold shadow-xs'
                        : 'text-gray-700 dark:text-gray-200 hover:text-devotional-saffron hover:bg-orange-50/50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Controls: Search, Theme, Auth */}
            <div className="hidden md:flex items-center space-x-3">
              
              {/* Quick Search Button */}
              <button
                onClick={() => navigate('/search')}
                className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-800 transition-all cursor-pointer"
                title="Search Pandits & Pujas"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Dark / Light Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-800 transition-all cursor-pointer"
                aria-label="Toggle theme"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
              </button>

              {/* User State / Action Buttons */}
              {isAuthenticated ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-orange-50/80 dark:bg-gray-800 border border-orange-200/80 dark:border-gray-700 hover:border-devotional-saffron transition-all cursor-pointer shadow-xs"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-devotional-saffron to-amber-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {user?.name ? user.name.charAt(0).toUpperCase() : '🙏'}
                    </div>
                    <div className="text-left hidden lg:block">
                      <p className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-tight max-w-[100px] truncate">
                        {user?.name || 'Devotee'}
                      </p>
                      <span className="text-[10px] font-semibold text-devotional-saffron dark:text-amber-400 capitalize">
                        {userType === 'pandit' ? 'Vedic Acharya' : 'Devotee'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-gray-900 border border-orange-200/80 dark:border-gray-700 shadow-2xl py-2 z-50 animate-fade-in">
                      <div className="px-4 py-3 border-b border-orange-100 dark:border-gray-800">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Signed in as</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.email}</p>
                      </div>

                      <div className="py-1">
                        <Link
                          to={userType === 'pandit' ? '/pandit/dashboard' : '/bhakt/dashboard'}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-devotional-saffron" />
                          Dashboard & Bookings
                        </Link>
                        {userType === 'pandit' && (
                          <Link
                            to="/pandit/onboarding"
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                          >
                            <Award className="w-4 h-4 text-devotional-gold" />
                            Update Pandit Profile
                          </Link>
                        )}
                        <Link
                          to="/pujas"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800 hover:text-devotional-saffron transition-colors"
                        >
                          <BookOpen className="w-4 h-4 text-devotional-sacred" />
                          Puja Vidhis & Samagri
                        </Link>
                      </div>

                      <div className="border-t border-orange-100 dark:border-gray-800 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 hover:text-devotional-saffron hover:bg-orange-50/60 dark:hover:bg-gray-800 transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-devotional-saffron to-devotional-sacred hover:from-devotional-sacred hover:to-amber-600 text-white shadow-warm hover:shadow-lg transition-all active:scale-95 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Join Free</span>
                  </Link>
                </div>
              )}

            </div>

            {/* Mobile Action Hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl text-gray-600 dark:text-gray-300"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-orange-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-orange-200 dark:border-gray-700"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Flyout Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-orange-100 dark:border-gray-800 bg-white/98 dark:bg-gray-900/98 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-2xl">
            
            {/* Sacred City Selector for Mobile */}
            <div className="p-3 rounded-2xl bg-orange-50/60 dark:bg-gray-800/80 border border-orange-200/70 dark:border-gray-700 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-devotional-saffron" /> City Filter:
              </span>
              <select
                value={selectedCity}
                onChange={(e) => handleCitySelect(e.target.value)}
                className="text-xs font-semibold bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-orange-200 dark:border-gray-700 rounded-lg px-2 py-1"
              >
                {CITIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                    location.pathname === link.path
                      ? 'bg-devotional-saffron text-white shadow-warm font-bold'
                      : 'text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Auth Actions Mobile */}
            <div className="pt-3 border-t border-orange-100 dark:border-gray-800 space-y-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to={userType === 'pandit' ? '/pandit/dashboard' : '/bhakt/dashboard'}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron font-bold text-sm"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-semibold border border-rose-200 dark:border-gray-800"
                  >
                    Sign Out ({user?.name || user?.email})
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    className="py-2.5 text-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-bold text-xs border border-gray-200 dark:border-gray-700"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="py-2.5 text-center rounded-xl bg-devotional-saffron text-white font-bold text-xs shadow-warm"
                  >
                    Join Free
                  </Link>
                </div>
              )}
            </div>

          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
