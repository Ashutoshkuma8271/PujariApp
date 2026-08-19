import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-devotional-temple to-gray-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-4xl">🕉️</span>
              <span className="font-display text-2xl font-bold">PanditJi</span>
            </div>
            <p className="text-gray-300 text-sm">
              Connecting devotees with experienced pandits for all your spiritual needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/search" className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Find Pandits
                </Link>
              </li>
              <li>
                <Link to="/pujas" className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Puja Types
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-devotional-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* For Pandits */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">For Pandits</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/signup" state={{ userType: 'pandit' }} className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Register as Pandit
                </Link>
              </li>
              <li>
                <Link to="/login" state={{ userType: 'pandit' }} className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Pandit Login
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-devotional-gold transition-colors">
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span>support@panditji.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>Bhopal, Madhya Pradesh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2024 PanditJi. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-devotional-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-devotional-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
