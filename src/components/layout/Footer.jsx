import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Lock,
  Headphones,
  Award,
  Sparkles,
  Flame,
  Calendar,
  User,
  LayoutDashboard,
  CheckCircle2,
  FileText
} from 'lucide-react';

const Footer = () => {
  const { isAuthenticated, user, userType } = useSelector((state) => state.auth);

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-orange-200/80 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-sans">
      
      {/* ── Top Trust & Sanctity Bar ── */}
      <div className="border-b border-orange-100/80 dark:border-gray-800 bg-orange-50/40 dark:bg-gray-900/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron flex items-center justify-center shrink-0 border border-orange-200 dark:border-gray-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-gray-900 dark:text-white">Gurukul Certified</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">100% verified Vedic Purohits</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron flex items-center justify-center shrink-0 border border-orange-200 dark:border-gray-700">
                <Lock className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-gray-900 dark:text-white">Dakshina Escrow Pool</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Disbursed post-ceremony</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron flex items-center justify-center shrink-0 border border-orange-200 dark:border-gray-700">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-gray-900 dark:text-white">Pure Vedic Samagri</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Organic herbs & gangajal</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron flex items-center justify-center shrink-0 border border-orange-200 dark:border-gray-700">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-gray-900 dark:text-white">24/7 Devotee Help</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Muhurat & ritual assistance</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Main Footer Columns with Professional Role-Aware Links ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-gray-800 flex items-center justify-center text-2xl text-devotional-saffron border border-orange-200/80 dark:border-gray-700 group-hover:scale-105 transition-transform">
                🪷
              </div>
              <span className="font-display text-2xl font-bold bg-gradient-to-r from-devotional-saffron via-orange-600 to-[#C2410C] dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
                Pujari <span className="font-serif italic text-[#C2410C] dark:text-amber-200">App</span>
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm leading-relaxed">
              India's premier sacred portal connecting devotees worldwide with verified Vedic Purohits, Vidyapeeth Acharyas, and authentic live Tirtha E-Pujas.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
              <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-gray-800/80">Varanasi</span>
              <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-gray-800/80">Haridwar</span>
              <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-gray-800/80">Ujjain</span>
              <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-gray-800/80">Ayodhya</span>
              <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-gray-800/80">Delhi NCR</span>
            </div>
          </div>

          {/* Role-Aware User Portal Links */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <span>
                {isAuthenticated && userType === 'pandit'
                  ? 'Acharya Portal'
                  : isAuthenticated && userType === 'bhakt'
                  ? 'Devotee Portal'
                  : 'Devotee Services'}
              </span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              {isAuthenticated && userType === 'bhakt' && (
                <>
                  <li>
                    <Link to="/bhakt/dashboard" className="hover:text-devotional-saffron transition-colors flex items-center gap-1.5">
                      <LayoutDashboard className="w-3.5 h-3.5 text-devotional-saffron" />
                      <span>My Bookings & Sankalps</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/booking" className="hover:text-devotional-saffron transition-colors flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-devotional-saffron" />
                      <span>Schedule Shubh Muhurat</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/search" className="hover:text-devotional-saffron transition-colors">
                      Verified Vedic Purohits
                    </Link>
                  </li>
                  <li>
                    <Link to="/pujas" className="hover:text-devotional-saffron transition-colors">
                      Browse 40+ Sacred Pujas
                    </Link>
                  </li>
                </>
              )}

              {isAuthenticated && userType === 'pandit' && (
                <>
                  <li>
                    <Link to="/pandit/dashboard" className="hover:text-devotional-saffron transition-colors flex items-center gap-1.5">
                      <LayoutDashboard className="w-3.5 h-3.5 text-devotional-saffron" />
                      <span>Pandit Command Center</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/pandit/onboarding" className="hover:text-devotional-saffron transition-colors flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-devotional-gold" />
                      <span>Gurukul Verification</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/pandit/dashboard" className="hover:text-devotional-saffron transition-colors">
                      Dakshina Escrow Pool
                    </Link>
                  </li>
                  <li>
                    <Link to="/pujas" className="hover:text-devotional-saffron transition-colors">
                      Vedic Ritual Guidelines
                    </Link>
                  </li>
                </>
              )}

              {!isAuthenticated && (
                <>
                  <li>
                    <Link to="/pujas" className="hover:text-devotional-saffron transition-colors">
                      Sacred Puja Catalog
                    </Link>
                  </li>
                  <li>
                    <Link to="/search" className="hover:text-devotional-saffron transition-colors">
                      Find Verified Pujaris
                    </Link>
                  </li>
                  <li>
                    <Link to="/booking" className="hover:text-devotional-saffron transition-colors">
                      Book Shubh Muhurat
                    </Link>
                  </li>
                  <li>
                    <Link to="/login" className="hover:text-devotional-saffron transition-colors">
                      Devotee Sign In
                    </Link>
                  </li>
                  <li>
                    <Link to="/signup" state={{ userType: 'pandit' }} className="hover:text-devotional-saffron transition-colors">
                      Join as Vedic Purohit
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Sacred Ceremonies */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Sacred Pujas
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/pujas?category=Life Events" className="hover:text-devotional-saffron transition-colors">
                  Griha Pravesh & Vastu
                </Link>
              </li>
              <li>
                <Link to="/pujas?category=Religious" className="hover:text-devotional-saffron transition-colors">
                  Maha Rudrabhishek Hawan
                </Link>
              </li>
              <li>
                <Link to="/pujas?category=Life Events" className="hover:text-devotional-saffron transition-colors">
                  Vivah & Shubh Sanskars
                </Link>
              </li>
              <li>
                <Link to="/pujas?category=Religious" className="hover:text-devotional-saffron transition-colors">
                  Satyanarayan Katha
                </Link>
              </li>
              <li>
                <Link to="/pujas?category=Dosha Nivaran" className="hover:text-devotional-saffron transition-colors">
                  Navagraha Shanti Hawan
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Sacred Tirthas */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              Sanctity & Help
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-devotional-saffron shrink-0" />
                <span>+91 1800 890 2026</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-devotional-saffron shrink-0" />
                <span>blessings@pujariapp.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-devotional-saffron shrink-0 mt-0.5" />
                <span>Dashashwamedh Ghat, Varanasi</span>
              </li>
              <li className="pt-1">
                <Link to="/contact" className="text-devotional-saffron font-bold hover:underline inline-flex items-center gap-1">
                  <span>Contact 24/7 Support</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar: Copyright & Dedicated Understated Admin Entry Point (Only for Authenticated Admins) ── */}
      <div className="border-t border-orange-100/90 dark:border-gray-800/90 py-5 bg-stone-50/70 dark:bg-gray-950 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <p className="text-gray-500 dark:text-gray-400">
            © 2026 Pujari App. All sacred Vedic rituals performed with devotion, Vedic vidhi & purity.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400">
            <Link to="/about" className="hover:text-devotional-saffron transition-colors">About Us</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-devotional-saffron transition-colors">Sanctity & Privacy</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-devotional-saffron transition-colors">Terms of Devotion</Link>

            {/* Dedicated, Understated Admin Entry Point (Exclusively for Authenticated Administrator) */}
            {isAuthenticated && userType === 'admin' && (
              <>
                <span>•</span>
                <Link 
                  to="/admin" 
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 dark:bg-amber-400/10 text-amber-700 dark:text-amber-300 hover:text-amber-600 hover:bg-amber-500/20 font-semibold transition-all border border-amber-500/20 shadow-2xs"
                  title="Authenticated Administrator Control Center"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                  <span>Admin Panel</span>
                </Link>
              </>
            )}
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
