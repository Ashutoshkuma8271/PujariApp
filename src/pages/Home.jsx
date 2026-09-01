import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  Video, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  Flame, 
  Star, 
  Award, 
  BookOpen, 
  Users, 
  PhoneCall,
  HeartHandshake,
  Check,
  Play,
  Compass
} from 'lucide-react';
import { pujaTypes, hinduFestivals, ritualImages, pandits } from '../data/mockData';
import PujaCard from '../components/puja/PujaCard';
import HeroSlider from '../components/home/HeroSlider';

const CITIES = [
  'All Sacred Cities',
  'Varanasi',
  'Ayodhya',
  'Haridwar',
  'Mathura',
  'Ujjain',
  'Bhopal',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Prayagraj'
];

const Home = () => {
  const navigate = useNavigate();

  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPuja, setSelectedPuja] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isOnlineMode, setIsOnlineMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const handleHeroSearch = (e) => {
    e?.preventDefault?.();
    navigate('/search', {
      state: {
        location: selectedCity === 'All Sacred Cities' ? '' : selectedCity,
        pujaType: selectedPuja ? parseInt(selectedPuja, 10) : undefined,
        isOnline: isOnlineMode || undefined,
        date: selectedDate || undefined
      }
    });
  };

  const quickPujas = [
    { id: 1, label: '🏠 Grih Pravesh' },
    { id: 7, label: '🔱 Rudrabhishek' },
    { id: 3, label: '🙏 Satyanarayan' },
    { id: 2, label: '💑 Vivah Sanskar' },
    { id: 5, label: '🪔 Diwali Lakshmi' },
    { id: 8, label: '🐘 Ganesh Puja' },
  ];

  const filteredPujas = activeCategory === 'All'
    ? pujaTypes
    : pujaTypes.filter(p => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  const features = [
    { 
      icon: <ShieldCheck className="w-8 h-8 text-devotional-saffron" />, 
      title: 'Verified & Certified Purohits', 
      description: 'Every Acharya undergoes strict background verification, Gurukul credentials review, and traditional Vedic lineage validation.' 
    },
    { 
      icon: <Users className="w-8 h-8 text-amber-500" />, 
      title: 'Guest Devotee Booking', 
      description: 'No tedious signups required. Book your auspicious ritual immediately as a guest and receive instant confirmation.' 
    },
    { 
      icon: <Sparkles className="w-8 h-8 text-devotional-gold" />, 
      title: 'Transparent Dakshina Escrow', 
      description: 'Clear upfront ritual pricing with zero hidden charges. Dakshina held safely in trust until ceremony completion.' 
    },
    { 
      icon: <Video className="w-8 h-8 text-blue-500" />, 
      title: 'Live HD E-Puja Streaming', 
      description: 'Attend sacred mantras and homas remotely from anywhere globally with high-definition two-way audio/video streams.' 
    },
    { 
      icon: <BookOpen className="w-8 h-8 text-emerald-600" />, 
      title: 'Curated Samagri Lists', 
      description: 'Get comprehensive authentic Vedic samagri checklists for every puja or opt for Acharya-provided items.' 
    },
    { 
      icon: <Star className="w-8 h-8 text-orange-500" />, 
      title: 'Authentic Devotee Reviews', 
      description: 'Read real verified ratings, audio chants feedback, and experiences from thousands of devotees across India.' 
    },
  ];

  const testimonials = [
    { 
      name: 'Vikram Singh', 
      location: 'Varanasi, UP', 
      rating: 5, 
      puja: 'Rudrabhishek at Kashi', 
      comment: 'Booked Pt. Aditya for Rudrabhishek at Kashi Vishwanath ghats. The chanting of Vedic mantras was transcendent and pure!', 
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80' 
    },
    { 
      name: 'Priya Sharma', 
      location: 'Bhopal, MP', 
      rating: 5, 
      puja: 'Grih Pravesh Vastu Puja', 
      comment: 'Found the perfect Shastriji for our new home ceremony. Arrived on time with complete pure samagri and explained every vidhi.', 
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' 
    },
    { 
      name: 'Deepak Yadav', 
      location: 'Delhi NCR', 
      rating: 5, 
      puja: 'Satyanarayan Katha', 
      comment: 'Our extended family joined through the live E-Puja video room while we were abroad. Crisp audio and deeply peaceful experience.', 
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' 
    },
  ];

  return (
    <div className="min-h-screen bg-devotional-cream/40 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      
      {/* ─────────────────────────────────────────────────────────────
          1. FULL-LENGTH 4-SLIDE CINEMATIC HERO SLIDER
         ───────────────────────────────────────────────────────────── */}
      <HeroSlider />

      {/* ─────────────────────────────────────────────────────────────
          2. FIND PANDIT & SHUBH MUHURAT SEARCH DOCK (DIRECTLY BELOW HERO)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative z-30 -mt-10 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border-2 border-orange-200/90 dark:border-gray-800 p-5 sm:p-7 backdrop-blur-xl">
          
          {/* Top Panchang / Auspicious Muhurat Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-orange-100 dark:border-gray-800">
            <div className="flex items-center gap-2 text-xs">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-devotional-saffron opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-devotional-saffron"></span>
              </span>
              <span className="font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Today's Shubh Choghadiya:
              </span>
              <span className="text-devotional-sacred dark:text-amber-300 font-semibold">
                Amrit & Shubh (10:30 AM – 01:15 PM)
              </span>
              <span className="text-gray-400 hidden md:inline">• Abhijit Muhurat: 11:48 AM – 12:38 PM</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Escrow Protected Dakshina</span>
            </div>
          </div>

          {/* Unified Search Form */}
          <form onSubmit={handleHeroSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              
              {/* Location Select */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-devotional-saffron" /> City / Tirtha
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-devotional-saffron outline-none cursor-pointer"
                >
                  {CITIES.map(c => (
                    <option key={c} value={c === 'All Sacred Cities' ? '' : c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Puja Type Select */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-devotional-gold" /> Puja Ceremony
                </label>
                <select
                  value={selectedPuja}
                  onChange={(e) => setSelectedPuja(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-devotional-saffron outline-none cursor-pointer"
                >
                  <option value="">All Sacred Pujas & Havans</option>
                  {pujaTypes.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              {/* Date Picker */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-devotional-sacred" /> Muhurat Date
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-devotional-saffron outline-none"
                />
              </div>

              {/* Search Button */}
              <div className="flex flex-col justify-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-6 rounded-xl bg-gradient-to-r from-devotional-saffron to-devotional-sacred hover:from-devotional-sacred hover:to-amber-600 text-white text-xs font-bold shadow-warm hover:shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer h-[42px]"
                >
                  <Search className="w-4 h-4" />
                  <span>Find Verified Pandits</span>
                </button>
              </div>

            </div>

            {/* Bottom Controls: E-Puja Toggle & Quick Puja Tags */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-orange-100 dark:border-gray-800">
              
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-700 dark:text-gray-300 select-none bg-orange-50/80 dark:bg-gray-800/80 px-3 py-1.5 rounded-lg border border-orange-200/80 dark:border-gray-700">
                  <input
                    type="checkbox"
                    checked={isOnlineMode}
                    onChange={(e) => setIsOnlineMode(e.target.checked)}
                    className="w-4 h-4 rounded text-devotional-saffron focus:ring-devotional-saffron border-gray-300 cursor-pointer"
                  />
                  <span className="flex items-center gap-1 font-semibold">
                    <Video className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    Live HD E-Puja Only
                  </span>
                </label>
              </div>

              {/* Quick Puja Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase mr-1">Trending:</span>
                {quickPujas.map((qp) => (
                  <button
                    key={qp.id}
                    type="button"
                    onClick={() => navigate('/search', { state: { pujaType: qp.id } })}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-devotional-saffron hover:bg-orange-50 dark:hover:bg-gray-700 transition-all cursor-pointer"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>

            </div>

          </form>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          3. SACRED HINDU CEREMONIES & FESTIVALS (AUTHENTIC REAL IMAGERY)
         ───────────────────────────────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900 border-y border-orange-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-devotional-sacred bg-orange-100/90 dark:bg-orange-950/70 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-devotional-saffron" /> Sacred Vedic Catalog
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Popular Hindu Ceremonies & Rituals
            </h2>
            <div className="decorative-line mx-auto mb-4" />
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-body">
              Performed strictly according to Shastric vidhis by certified Acharyas with authentic pure samagri.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {['All', 'Life Events', 'Religious', 'Festivals'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-devotional-saffron text-white shadow-warm scale-105'
                      : 'bg-orange-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-orange-200 dark:border-gray-700 hover:border-devotional-saffron'
                  }`}
                >
                  {cat === 'All' ? 'All Sacred Pujas' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Pujas with Real Images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPujas.map((puja) => (
              <PujaCard 
                key={puja.id} 
                puja={puja} 
                onClick={() => navigate('/search', { state: { pujaType: puja.id } })} 
              />
            ))}
          </div>

          {/* Bottom Action */}
          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/pujas')} 
              className="btn-secondary text-sm font-semibold px-8 py-3.5 shadow-sm inline-flex items-center gap-2 cursor-pointer"
            >
              Explore All 24+ Vedic Ceremonies <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          4. UPCOMING HINDU FESTIVALS CALENDAR (REAL FESTIVAL PHOTOGRAPHY)
         ───────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-devotional-cream/60 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-devotional-sacred bg-orange-100/90 dark:bg-orange-950/70 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 mb-2">
                <Calendar className="w-3.5 h-3.5 text-devotional-saffron" /> Hindu Panchang 2026
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Upcoming Sacred Festivals & Mahotsavs
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Advance reservation of verified Purohits for auspicious festival celebrations.
              </p>
            </div>

            <button
              onClick={() => navigate('/search')}
              className="btn-outline text-xs font-bold self-start md:self-auto flex items-center gap-1.5 cursor-pointer"
            >
              View Full Panchang <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Festival Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hinduFestivals.map((fest) => (
              <div 
                key={fest.id}
                className="card overflow-hidden group hover:shadow-xl transition-all duration-300 border border-orange-200/80 dark:border-gray-800 flex flex-col justify-between"
              >
                <div>
                  {/* Real Festival Photo */}
                  <div className="relative h-44 w-full overflow-hidden">
                    <img 
                      src={fest.image} 
                      alt={fest.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-devotional-saffron text-white shadow-md">
                      {fest.date}
                    </span>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="font-display text-lg font-bold drop-shadow-md">
                        {fest.name}
                      </h3>
                      <p className="text-xs text-amber-200 font-medium truncate">
                        {fest.tithi}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                      {fest.significance}
                    </p>
                    <div className="text-xs font-semibold text-devotional-sacred dark:text-devotional-gold">
                      Recommended: {fest.recommendedPuja}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    onClick={() => navigate('/search', { state: { query: fest.recommendedPuja } })}
                    className="w-full py-2 rounded-xl text-xs font-bold bg-orange-100/80 dark:bg-gray-800 text-devotional-saffron hover:bg-devotional-saffron hover:text-white transition-all text-center flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                  >
                    <span>Reserve Festival Pandit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          5. FEATURED GURUKUL-CERTIFIED ACHARYAS
         ───────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900 border-t border-orange-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-devotional-sacred bg-orange-100/90 dark:bg-orange-950/70 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 mb-2">
                <Award className="w-3.5 h-3.5 text-devotional-gold" /> Verified Purohits
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Featured Vedic Acharyas & Shastrijis
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Gurukul-trained, lineage-verified priests with transparent devotee ratings.
              </p>
            </div>

            <button
              onClick={() => navigate('/search')}
              className="btn-primary text-xs font-bold self-start md:self-auto flex items-center gap-1.5 cursor-pointer"
            >
              Browse All 500+ Pandits <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pandits.slice(0, 3).map((pandit) => (
              <div 
                key={pandit.id}
                className="card p-5 border border-orange-200/80 dark:border-gray-800 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <img 
                      src={pandit.photo} 
                      alt={pandit.name} 
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-devotional-saffron shadow-sm"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-base font-bold text-gray-900 dark:text-white">
                          {pandit.name}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" title="Gurukul Verified" />
                      </div>
                      <p className="text-xs text-devotional-sacred dark:text-amber-400 font-semibold">{pandit.title}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> {pandit.rating}
                        </span>
                        <span>({pandit.reviewsCount} reviews)</span>
                        <span>• {pandit.experience} yrs exp</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                    {pandit.bio}
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                      <MapPin className="w-3.5 h-3.5 text-devotional-saffron" />
                      <span>{pandit.city}, {pandit.state}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {pandit.languages.map((l) => (
                        <span key={l} className="text-[10px] px-2 py-0.5 rounded-full bg-orange-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-orange-200/60 dark:border-gray-700">
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-orange-100 dark:border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-gray-500 block">Dakshina from</span>
                    <span className="text-sm font-bold text-devotional-saffron">₹{pandit.startingPrice}</span>
                  </div>
                  <button
                    onClick={() => navigate(`/pandits/${pandit.id}`)}
                    className="btn-primary text-xs py-2 px-4 shadow-warm cursor-pointer"
                  >
                    View Profile & Book
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          6. PLATFORM PILLARS & VEDIC GUARANTEES
         ───────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-devotional-cream/50 dark:bg-gray-950 border-t border-orange-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-devotional-sacred bg-orange-100/90 dark:bg-orange-950/70 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-devotional-saffron" /> The PanditJi Promise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Why Devotees Trust PanditJi
            </h2>
            <div className="decorative-line mx-auto mb-4" />
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-body">
              Transforming sacred ritual bookings with modern transparency, strict verification, and ancient Shastric integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="card p-6 border border-orange-200/80 dark:border-gray-800 hover:border-devotional-saffron/80 transition-all space-y-3"
              >
                <div className="p-3 w-fit rounded-2xl bg-orange-50 dark:bg-gray-800 border border-orange-200/60 dark:border-gray-700">
                  {feature.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-body">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          7. DEVOTEE TESTIMONIALS
         ───────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white dark:bg-gray-900 border-t border-orange-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-devotional-sacred bg-orange-100/90 dark:bg-orange-950/70 px-3.5 py-1.5 rounded-full border border-orange-200 dark:border-orange-800/60 mb-2">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Devotee Blessings
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Stories of Peace & Prosperity
            </h2>
            <div className="decorative-line mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, idx) => (
              <div 
                key={idx}
                className="card p-6 border border-orange-200/80 dark:border-gray-800 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 italic font-body leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-orange-100 dark:border-gray-800">
                  <img 
                    src={test.avatar} 
                    alt={test.name} 
                    className="w-10 h-10 rounded-full object-cover border border-orange-300"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-gray-900 dark:text-white">{test.name}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">{test.location} • {test.puja}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
