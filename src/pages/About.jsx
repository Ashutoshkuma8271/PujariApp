import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Sparkles, BookOpen, Users, Award, ChevronRight } from 'lucide-react';
import BackButton from '../components/common/BackButton';
import { ritualImages } from '../data/mockData';

const About = () => {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-devotional-cream/30 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        {/* Hero Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-devotional-saffron/10 text-devotional-sacred border border-devotional-saffron/20">
            <Sparkles className="w-3.5 h-3.5 text-devotional-gold" />
            Sacred Heritage & Modern Convenience
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            About <span className="text-gradient">PanditJi</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-body">
            Bridging timeless Vedic traditions with digital ease, connecting devotees worldwide with verified, knowledgeable purohits for every auspicious milestone.
          </p>
        </div>

        {/* Real Vedic Visual Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-3xl overflow-hidden shadow-xl border border-orange-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
          <div className="h-64 sm:h-80 rounded-2xl overflow-hidden relative">
            <img 
              src={ritualImages.hawanKundAgni} 
              alt="Sacred Vedic Hawan Kund" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <span className="text-white font-display text-base font-bold">Timeless Shastric Traditions</span>
            </div>
          </div>
          <div className="h-64 sm:h-80 rounded-2xl overflow-hidden relative">
            <img 
              src={ritualImages.varanasiGangaAarti} 
              alt="Varanasi Ganga Aarti Devotion" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <span className="text-white font-display text-base font-bold">Kashi & Haridwar Purohit Lineages</span>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-devotional p-6 space-y-3 bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron flex items-center justify-center text-2xl">
              🕉️
            </div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
              Authentic Vedic Rituals
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Every puja follows strict Shastric guidelines, accurate mantra chanting, and sacred Vedic samagri preparation.
            </p>
          </div>

          <div className="card-devotional p-6 space-y-3 bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-gray-800 text-devotional-gold flex items-center justify-center text-2xl">
              🛡️
            </div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
              100% Verified Pandits
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Our priests undergo multi-tiered vetting covering Vedic lineage, Gurukul certifications, and experience checks.
            </p>
          </div>

          <div className="card-devotional p-6 space-y-3 bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-gray-800 text-devotional-maroon dark:text-rose-400 flex items-center justify-center text-2xl">
              🌐
            </div>
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
              In-Person & E-Pujas
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Whether welcoming blessings at your home or joining via high-definition HD live video streams from anywhere globally.
            </p>
          </div>
        </div>

        {/* Commitment Section */}
        <div className="card-devotional p-8 space-y-6 bg-white dark:bg-gray-900">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            Our Devotional Pledge
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-devotional-saffron shrink-0 mt-0.5" />
              <span><strong>Guaranteed Dakshina Escrow:</strong> Your payment remains safe in escrow until the ritual is performed to your spiritual satisfaction.</span>
            </div>
            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-devotional-gold shrink-0 mt-0.5" />
              <span><strong>Fair Honorarium for Purohits:</strong> We empower Vedic scholars and priests with direct devotees and transparent bookings.</span>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-devotional-sacred shrink-0 mt-0.5" />
              <span><strong>Zero Compromise on Vidhi:</strong> We adhere strictly to Sanskrit scriptures and traditional samagri lists without shortcuts.</span>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Dedicated Devotee Support:</strong> Our team is available 24/7 to assist with custom muhurat scheduling and arrangements.</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-4">
          <Link to="/search" className="btn-primary text-sm shadow-warm inline-flex items-center gap-2">
            Schedule a Sacred Ceremony <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
