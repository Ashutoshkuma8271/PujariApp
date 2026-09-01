import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Flame, 
  ArrowRight, 
  ShieldCheck, 
  Video, 
  Calendar,
  Heart
} from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: '🪔 AUSPICIOUS VEDIC COLLECTION 2026',
    titlePrefix: 'Sacred Vedic Pujas & Chanting',
    titleHighlight: 'At Your Home.',
    description: 'Discover certified Gurukul Acharyas, traditional Veda Samhitas, and authentic ritual samagri delivered directly to your doorstep with 100% Dakshina escrow.',
    primaryBtn: 'Book Puja Now',
    primaryLink: '/search',
    secondaryBtn: 'Explore Collection',
    secondaryLink: '/pujas',
    image: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=2000&q=85',
    accentColor: '#84cc16', // lime accent like reference
    bgPosition: 'center 45%'
  },
  {
    id: 2,
    tag: '🔱 MAHASHIVRATRI & RUDRABHISHEK',
    titlePrefix: 'Divine Rudrabhishek & Aarti',
    titleHighlight: 'Live From Kashi.',
    description: 'Experience powerful Rudram chantings, Panchamrit snanam, and Maha Ganga Aarti conducted by generational Purohits at holy Varanasi ghats or your home.',
    primaryBtn: 'Book Rudrabhishek',
    primaryLink: '/booking?puja=7',
    secondaryBtn: 'View Shiva Vidhi',
    secondaryLink: '/pujas/7',
    image: 'https://images.unsplash.com/photo-1561361513-2ae579840811?auto=format&fit=crop&w=2000&q=85',
    accentColor: '#38bdf8', // sacred cyan/blue
    bgPosition: 'center 35%'
  },
  {
    id: 3,
    tag: '🏠 HOUSEWARMING CEREMONY 2026',
    titlePrefix: 'Auspicious Grih Pravesh',
    titleHighlight: 'With Vastu Shanti.',
    description: 'Cleanse and sanctify your new home with Kalash Sthapana, Navagraha Hawan, and Lakshmi Pravesh performed on shubh Choghadiya muhurats.',
    primaryBtn: 'Book Housewarming',
    primaryLink: '/booking?puja=1',
    secondaryBtn: 'View Samagri List',
    secondaryLink: '/pujas/1',
    image: 'https://images.unsplash.com/photo-1605647540924-852290673059?auto=format&fit=crop&w=2000&q=85',
    accentColor: '#fbbf24', // golden amber
    bgPosition: 'center 50%'
  },
  {
    id: 4,
    tag: '💑 SACRED VEDIC MARRIAGE RITUALS',
    titlePrefix: 'Traditional Vivah Sanskar',
    titleHighlight: 'By Verified Acharyas.',
    description: 'Complete Saptapadi, Kanyadaan, and Vedic Agni vows conducted with sacred mantra precision, kundali matching consultation, and certified lineage purohits.',
    primaryBtn: 'Book Wedding Pandit',
    primaryLink: '/booking?puja=2',
    secondaryBtn: 'Explore Vivah Vidhi',
    secondaryLink: '/pujas/2',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85',
    accentColor: '#f97316', // devotional saffron
    bgPosition: 'center 40%'
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentSlide]);

  const slide = SLIDES[currentSlide];

  return (
    <div 
      className="relative w-full overflow-hidden bg-gray-950 select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ minHeight: '520px' }}
    >
      {/* Background Slides */}
      {SLIDES.map((s, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Immersive Photo Background */}
            <div 
              className="absolute inset-0 bg-cover bg-no-repeat transform scale-105 transition-transform duration-[6000ms] ease-out"
              style={{ 
                backgroundImage: `url(${s.image})`,
                backgroundPosition: s.bgPosition,
                transform: isActive ? 'scale(1.04)' : 'scale(1.12)'
              }}
            />

            {/* Dark Cinematic Vignette Overlays matching reference photo */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/50" />
            <div className="absolute inset-0 bg-radial-vignette opacity-80" />
          </div>
        );
      })}

      {/* Main Slide Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 md:py-24 flex flex-col justify-center min-h-[520px] md:min-h-[580px]">
        <div className="max-w-2xl lg:max-w-3xl space-y-6">
          
          {/* Top Pill Badge (Exact match with reference image style: bordered pill) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-black/40 border border-white/20 text-white backdrop-blur-md shadow-lg animate-fade-in">
            <span style={{ color: slide.accentColor }} className="text-sm">🍃</span>
            <span style={{ color: slide.accentColor }} className="font-semibold">{slide.tag}</span>
          </div>

          {/* Bold Serif Headline with Accent Highlight */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold text-white tracking-tight leading-[1.08] drop-shadow-2xl">
            {slide.titlePrefix}{' '}
            <span 
              style={{ color: slide.accentColor }} 
              className="inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            >
              {slide.titleHighlight}
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl font-normal leading-relaxed drop-shadow-md">
            {slide.description}
          </p>

          {/* Dual Action Buttons (Reference style: Vibrant Solid Pill + Dark Outlined Pill) */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => navigate(slide.primaryLink)}
              style={{ backgroundColor: slide.accentColor }}
              className="px-6 sm:px-8 py-3.5 rounded-full text-black font-bold text-sm sm:text-base flex items-center gap-2 shadow-2xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              <span>{slide.primaryBtn}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={() => navigate(slide.secondaryLink)}
              className="px-6 sm:px-7 py-3.5 rounded-full text-white font-semibold text-sm sm:text-base border border-white/30 bg-black/40 hover:bg-white/10 backdrop-blur-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <span>{slide.secondaryBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Left Arrow Navigation Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90 hover:scale-105 shadow-xl cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Right Arrow Navigation Button */}
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90 hover:scale-105 shadow-xl cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Slide Indicator Dots & Progress Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/15">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide 
                ? 'w-8 h-2 bg-white shadow-glow' 
                : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default HeroSlider;
