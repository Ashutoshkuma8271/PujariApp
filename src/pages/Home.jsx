import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Sparkles, 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Award, 
  Star, 
  CheckCircle2, 
  Video, 
  Users, 
  HelpCircle,
  Clock,
  Flame,
  Search,
  Grid,
  Headphones,
  Check
} from 'lucide-react';
import { pujaTypes, mockPandits, CITIES } from '../data/mockData';
import PujaCard from '../components/puja/PujaCard';
import PanditCard from '../components/pandits/PanditCard';

// 4 High-Resolution Temple & Vedic Photography Slides
const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1561361513-2ae579840811?auto=format&fit=crop&w=1920&q=85',
    title: 'Sacred Rituals, Divine Blessings',
    tagline: 'Connect with Verified Purohits',
    subtitle: 'Book authentic Vedic ceremonies, Hawans & Pujas performed with utmost devotion, purity, and certified Vidyapeeth traditions.',
    badge: '🕉️ Timeless Vedic Heritage',
    alt: 'Sacred Varanasi Ganga Aarti twilight ritual and temple ghats'
  },
  {
    image: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1920&q=85',
    title: 'Vedic Hawans & Griha Pravesh',
    tagline: '100% Pure Organic Samagri Included',
    subtitle: 'Invoking peace, prosperity, and divine energy with certified Vedic chants, sacred Samidha, and Shanti Sanskars.',
    badge: '🔥 Authentic Agni Hawan',
    alt: 'Vedic Hawan Kund with sacred Agni and pure puja samagri'
  },
  {
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=85',
    title: 'Two-Way HD Live E-Pujas Worldwide',
    tagline: 'Personalized Sankalp from Sacred Tirthas',
    subtitle: 'Participate in real-time holy ceremonies from the comfort of your home with sacred Prasad and energized Yantra delivery.',
    badge: '🪷 Global Tirtha Streaming',
    alt: 'Golden Temple architecture and divine morning puja atmosphere'
  },
  {
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1920&q=85',
    title: 'Shubh Muhurat & Astrological Guidance',
    tagline: 'Calculated with Vedic Panchang Precision',
    subtitle: 'Find the most auspicious Tithi, Nakshatra & time for Vivah, Namkaran, Vastu Shanti, and festive celebrations.',
    badge: '✨ Auspicious Nakshatra Calculation',
    alt: 'Traditional Diya, fresh marigold flowers and sacred Puja thali'
  }
];

// 4-item Trust & Feature Metrics
const TRUST_STATS = [
  {
    icon: ShieldCheck,
    title: '100% Secure',
    subtitle: 'Dakshina Escrow Protected',
    color: 'text-devotional-saffron bg-orange-50 dark:bg-orange-950/70 border-orange-200 dark:border-orange-800'
  },
  {
    icon: Clock,
    title: 'On-Time Puja',
    subtitle: 'Punctual Acharya Arrival',
    color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/70 border-amber-200 dark:border-amber-800'
  },
  {
    icon: Headphones,
    title: '24/7 Helpline',
    subtitle: 'Dedicated Devotee Care',
    color: 'text-devotional-sacred bg-red-50 dark:bg-red-950/70 border-red-200 dark:border-red-800'
  },
  {
    icon: Award,
    title: 'Certified Pandits',
    subtitle: 'Gurukul & Vidyapeeth Vetted',
    color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800'
  }
];

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Search dock states
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPuja, setSelectedPuja] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isOnlineMode, setIsOnlineMode] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  // High-performance image preloading for zero-latency seamless cross-fades
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Seamless auto-sliding hero carousel (every 6 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/search', {
      state: {
        location: selectedCity,
        pujaType: selectedPuja,
        date: selectedDate,
        onlineOnly: isOnlineMode
      }
    });
  };

  const handlePujaClick = (puja) => {
    navigate('/search', { state: { pujaType: puja.id, pujaName: puja.name } });
  };

  const faqs = [
    {
      q: 'How does Pujari App verify and certify Pandits?',
      a: 'Every Acharya and Purohit on Pujari App undergoes a rigorous multi-tier verification process: Gurukul/Vidyapeeth degree authentication, background verification, Vedic chanting assessments, and minimum 5+ years of verified puja experience.'
    },
    {
      q: 'What is the 100% Dakshina Escrow Protection?',
      a: 'When you book a puja, your payment is safely held in our secure escrow account. The Dakshina is only disbursed to the Pandit after the ceremony is successfully and satisfactorily completed.'
    },
    {
      q: 'Can I book a live E-Puja if I reside outside India?',
      a: 'Yes! We facilitate real-time, interactive Two-Way HD Live E-Pujas directly from sacred Tirthas (Varanasi, Haridwar, Ujjain, Ayodhya). Prasad and energised Yantras are dispatched internationally to your doorstep.'
    },
    {
      q: 'Are authentic Puja Samagri and Hawan items included?',
      a: 'You can choose between "Pandit Only" or "All-Inclusive Samagri" packages where our Purohits bring pure gangajal, desi ghee, samidha, and all 30+ Vedic Hawan herbs.'
    }
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-20">
      
      {/* ─────────────────────────────────────────────────────────────
          1. SEAMLESS FULL-WIDTH HERO CAROUSEL (MINIMALIST, NO MANUAL CONTROLS/DOTS)
          Auto-cycles through 4 high-quality Vedic temple images with smooth cross-fade
         ───────────────────────────────────────────────────────────── */}
      <section className="relative px-3 sm:px-6 lg:px-8 pt-3 sm:pt-6">
        
        {/* Full-Size Banner Container */}
        <div className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl border border-orange-200/50 dark:border-gray-800 bg-stone-950 flex flex-col justify-center p-6 sm:p-10 lg:p-16">
          
          {/* 4 Background Images with Smooth Cross-Fade Transitions */}
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-[opacity,transform] ${
                currentSlide === idx ? 'opacity-100 z-0' : 'opacity-0 -z-10'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[8000ms]"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}

          {/* Devotional Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 z-10 pointer-events-none" />
          
          {/* Subtle Warm Saffron Glow */}
          <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-3xl z-10 pointer-events-none" />

          {/* Hero Content Block */}
          <div className="relative z-20 max-w-3xl space-y-4 sm:space-y-6 text-left px-2 sm:px-6">
            
            {/* Active Slide Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold shadow-lg">
              <span>{HERO_SLIDES[currentSlide].badge}</span>
              <span className="text-amber-400/50">•</span>
              <span className="text-gray-200 font-medium hidden sm:inline">{HERO_SLIDES[currentSlide].tagline}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg">
              {HERO_SLIDES[currentSlide].title.split(',')[0]}
              {HERO_SLIDES[currentSlide].title.includes(',') && (
                <>
                  ,<br />
                  <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                    {HERO_SLIDES[currentSlide].title.split(',')[1]}
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-base lg:text-lg text-gray-200 font-sans max-w-2xl leading-relaxed drop-shadow">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>

            {/* Trust Highlights */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-xs text-gray-200 font-medium">
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl border border-white/15">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified Gurukul Acharyas</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl border border-white/15">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>100% Pure Organic Samagri</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl border border-white/15">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Dakshina Escrow Security</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="px-6 sm:px-8 py-3.5 rounded-2xl font-bold text-gray-950 text-xs sm:text-sm bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:brightness-105 shadow-xl shadow-orange-500/25 transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book a Puja Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/pujas')}
                className="px-5 sm:px-7 py-3.5 rounded-2xl font-bold text-white text-xs sm:text-sm bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-amber-400 transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore All Pujas</span>
                <Grid className="w-4 h-4 text-amber-300" />
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. TRUST & ASSURANCE METRICS DOCK
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg border border-orange-200/90 dark:border-gray-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:divide-x divide-orange-100 dark:divide-gray-800">
            {TRUST_STATS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className={`flex items-center gap-4 ${idx > 0 ? 'lg:pl-6' : ''}`}>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${item.color} shadow-xs`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col text-left">
                    <h3 className="font-display text-base font-bold text-gray-950 dark:text-white leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. FIND PUJARI & SHUBH MUHURAT BOOKING DOCK
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-orange-200/80 dark:border-gray-800 shadow-xl p-6 sm:p-10 text-left">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-orange-100 dark:border-gray-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Auspicious Muhurat Booking</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">
                Find Certified Gurukul Acharyas
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs sm:text-sm border border-emerald-200 dark:border-emerald-800 self-start md:self-auto shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Dakshina Escrow Protected</span>
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="mt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
              
              {/* City Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-devotional-saffron" /> City / Sacred Tirtha
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-devotional-saffron outline-none cursor-pointer shadow-xs"
                >
                  {CITIES.map(c => (
                    <option key={c} value={c === 'All Sacred Cities' ? '' : c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Ceremony Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-devotional-gold" /> Puja Ceremony
                </label>
                <select
                  value={selectedPuja}
                  onChange={(e) => setSelectedPuja(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-devotional-saffron outline-none cursor-pointer shadow-xs"
                >
                  <option value="">All Sacred Ceremonies & Havans</option>
                  {pujaTypes.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              {/* Muhurat Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-devotional-sacred" /> Muhurat Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold focus:ring-2 focus:ring-devotional-saffron outline-none shadow-xs"
                />
              </div>

              {/* Search Button */}
              <div className="flex flex-col justify-end">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-devotional-saffron via-[#F97316] to-[#EA580C] hover:brightness-105 text-white text-sm font-bold shadow-warm hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer h-[48px]"
                >
                  <Search className="w-4 h-4" />
                  <span>Find Available Pujaris</span>
                </button>
              </div>

            </div>

            {/* Bottom Filter Toggles */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-orange-100 dark:border-gray-800">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm text-gray-800 dark:text-gray-200 select-none bg-orange-50/80 dark:bg-gray-800/80 px-4 py-2.5 rounded-2xl border border-orange-200/80 dark:border-gray-700">
                <input
                  type="checkbox"
                  checked={isOnlineMode}
                  onChange={(e) => setIsOnlineMode(e.target.checked)}
                  className="w-4 h-4 rounded text-devotional-saffron focus:ring-devotional-saffron border-gray-300 cursor-pointer"
                />
                <span className="flex items-center gap-1.5 font-bold">
                  <Video className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Live HD E-Puja Only (Worldwide)
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-gray-500 uppercase">Popular:</span>
                {pujaTypes.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate('/search', { state: { pujaType: p.id } })}
                    className="font-semibold px-3 py-1.5 rounded-xl bg-orange-50/70 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-orange-200/60 dark:border-gray-700 hover:border-devotional-saffron hover:text-devotional-saffron transition-all cursor-pointer"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          </form>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. POPULAR SACRED CEREMONIES GRID
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Traditional Rituals</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
              Popular Sacred Ceremonies
            </h2>
          </div>
          <Link
            to="/pujas"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-devotional-saffron hover:text-[#EA580C] transition-colors"
          >
            <span>Explore All 40+ Pujas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pujaTypes.slice(0, 6).map((puja) => (
            <PujaCard key={puja.id} puja={puja} onClick={handlePujaClick} />
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. LIVE E-PUJA WORLDWIDE FEATURE BANNER
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-stone-900 via-stone-800 to-stone-950 border border-amber-500/30 text-white p-8 sm:p-12 shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>Real-Time HD Two-Way Live Streaming</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Participate in Tirtha Pujas <br />
                <span className="text-amber-300">from Anywhere in the World</span>
              </h2>

              <p className="text-xs sm:text-base text-gray-300 max-w-xl leading-relaxed">
                Connect live via Zoom or Google Meet with revered Purohits at Dashashwamedh Ghat Varanasi, Har Ki Pauri Haridwar, and Mahakaleshwar Ujjain. Your personalized Sankalp is chanted with name and Gotra.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-200 bg-white/10 px-3 py-2 rounded-xl">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Personalized Sankalp</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-200 bg-white/10 px-3 py-2 rounded-xl">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>HD 2-Way Video Call</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-200 bg-white/10 px-3 py-2 rounded-xl">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Global Prasad Delivery</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/booking', { state: { isOnline: true } })}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-gray-950 font-bold text-xs sm:text-sm shadow-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  Book Live E-Puja Now
                </button>
                <Link
                  to="/pujas?category=Religious"
                  className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all"
                >
                  View Tirtha Ceremonies
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1561361513-2ae579840811?auto=format&fit=crop&w=800&q=80"
                  alt="Live Ganga Aarti"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-amber-300 font-bold border border-amber-400/40">
                    🔴 Live Varanasi Ghat
                  </span>
                  <span className="text-gray-200 font-medium">108 Diya Maha Aarti</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. TOP VERIFIED VEDIC PUJARIS
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Certified Acharyas</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
              Top Rated Vedic Pujaris
            </h2>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-devotional-saffron hover:text-[#EA580C] transition-colors"
          >
            <span>View All Verified Pandits</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {mockPandits.slice(0, 3).map((pandit) => (
            <PanditCard key={pandit.id} pandit={pandit} />
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. HOW IT WORKS (STEP-BY-STEP PROCESS)
         ───────────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-b from-[#FFFBF2] to-[#FFF4D9] dark:from-gray-900 dark:to-gray-950 rounded-3xl border border-orange-200/90 dark:border-gray-800 p-8 sm:p-14 text-center shadow-md">
          
          <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Seamless Experience</span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-12">
            How Pujari App Works
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 text-devotional-saffron border-2 border-orange-200 dark:border-gray-700 shadow-md flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">Choose Puja or Pandit</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Select your required ceremony, date, language preference, and sacred location.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 text-devotional-saffron border-2 border-orange-200 dark:border-gray-700 shadow-md flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">Book & Escrow Dakshina</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Lock your Muhurat date securely. Your Dakshina is protected in 100% Escrow.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 text-devotional-saffron border-2 border-orange-200 dark:border-gray-700 shadow-md flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">Receive Sacred Samagri</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Acharya brings pure Vedic samagri and coordinates all auspicious preparations.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 text-devotional-saffron border-2 border-orange-200 dark:border-gray-700 shadow-md flex items-center justify-center text-2xl font-bold">
                4
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">Divine Puja & Blessings</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Experience authentic chanting and Hawan in-person or via interactive HD live stream.
              </p>
            </div>

          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="px-8 py-4 rounded-2xl font-bold text-white text-sm sm:text-base bg-gradient-to-r from-devotional-saffron via-[#F97316] to-[#EA580C] shadow-warm hover:shadow-xl transition-all active:scale-95 cursor-pointer"
            >
              Book Your Auspicious Puja Today →
            </button>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. DEVOTEE TESTIMONIALS
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Devotee Experiences</span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
            Blessings from Satisfied Families
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="card p-6 sm:p-8 space-y-4 text-left">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic leading-relaxed">
              "We booked Pt. Keshav Shastri for our Grih Pravesh in Varanasi. The Vedic chants and Hawan brought unbelievable peace to our new home. Highly recommend Pujari App!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-orange-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-gray-800 font-bold text-devotional-saffron flex items-center justify-center">
                RS
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">Rajesh & Sneha Sharma</p>
                <p className="text-xs text-gray-500">Grih Pravesh in Varanasi</p>
              </div>
            </div>
          </div>

          <div className="card p-6 sm:p-8 space-y-4 text-left">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic leading-relaxed">
              "Living in London, we wanted an authentic Rudrabhishek on Mahashivratri. The live 2-way HD stream from Kashi was crystal clear and conducted with complete purity."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-orange-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-gray-800 font-bold text-devotional-saffron flex items-center justify-center">
                AK
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">Ananya Kulkarni</p>
                <p className="text-xs text-gray-500">Live E-Puja from UK</p>
              </div>
            </div>
          </div>

          <div className="card p-6 sm:p-8 space-y-4 text-left">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic leading-relaxed">
              "Acharya Vidyadhar arrived on time with all 32 pure organic samagri items for Satyanarayan Katha. The transparency and Dakshina escrow gave us complete peace of mind."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-orange-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-gray-800 font-bold text-devotional-saffron flex items-center justify-center">
                VM
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">Vikram Mehra</p>
                <p className="text-xs text-gray-500">Satyanarayan Katha in Delhi NCR</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. FREQUENTLY ASKED QUESTIONS (ACCORDION)
         ───────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-devotional-saffron">Clarifications</span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-orange-200/80 dark:border-gray-800 overflow-hidden shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-display text-base font-bold text-gray-900 dark:text-white flex items-center justify-between cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-devotional-saffron font-bold text-lg">
                  {openFaq === idx ? '−' : '+'}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-sm text-gray-600 dark:text-gray-300 border-t border-orange-100 dark:border-gray-800 leading-relaxed font-sans text-left">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
