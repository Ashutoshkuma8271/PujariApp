import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { signOut } from '../../services/authService';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = async () => {
    await signOut();
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="glass-effect sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl">🕉️</span>
            <span className="font-display text-2xl font-bold text-gradient">
              PanditJi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/search" className="text-gray-700 dark:text-gray-200 hover:text-devotional-saffron transition-colors">
              Find Pandits
            </Link>
            <Link to="/pujas" className="text-gray-700 dark:text-gray-200 hover:text-devotional-saffron transition-colors">
              Puja Types
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to={userType === 'pandit' ? '/pandit/dashboard' : '/bhakt/dashboard'} 
                  className="text-gray-700 dark:text-gray-200 hover:text-devotional-saffron transition-colors"
                >
                  Dashboard
                </Link>
                <div className="flex items-center space-x-3">
                  <div className="text-sm">
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{user?.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{userType}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm text-devotional-saffron border border-devotional-saffron rounded-lg hover:bg-devotional-saffron hover:text-white transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 dark:text-gray-200 hover:text-devotional-saffron transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 animate-slide-up">
            <Link to="/search" className="block py-2 text-gray-700 dark:text-gray-200 hover:text-devotional-saffron">
              Find Pandits
            </Link>
            <Link to="/pujas" className="block py-2 text-gray-700 dark:text-gray-200 hover:text-devotional-saffron">
              Puja Types
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to={userType === 'pandit' ? '/pandit/dashboard' : '/bhakt/dashboard'} 
                  className="block py-2 text-gray-700 dark:text-gray-200 hover:text-devotional-saffron"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 text-devotional-saffron"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 text-gray-700 dark:text-gray-200">
                  Login
                </Link>
                <Link to="/signup" className="block py-2 text-devotional-saffron font-semibold">
                  Sign Up
                </Link>
              </>
            )}
            <button onClick={toggleDarkMode} className="w-full text-left py-2">
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
