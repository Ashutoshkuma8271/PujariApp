import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  Video, 
  Mic, 
  Volume2, 
  VolumeX, 
  PhoneOff, 
  BookOpen, 
  Sparkles, 
  Share2, 
  ShieldCheck, 
  Flame,
  Music
} from 'lucide-react';

const MANTRAS = [
  {
    name: 'Gayatri Mantra',
    sanskrit: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥',
    meaning: 'We meditate on that most adorable sacred light of the divine Source, who stimulates our intellects.'
  },
  {
    name: 'Maha Mrityunjaya Mantra',
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥',
    meaning: 'We worship the three-eyed one who nourishes all beings. May He liberate us from death and suffering.'
  },
  {
    name: 'Shanti Mantra',
    sanskrit: 'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः॥',
    meaning: 'May there be peace in celestial realms, atmosphere, earth, waters, plants, and all creation.'
  }
];

const VideoCall = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [activeMantra, setActiveMantra] = useState(0);
  const [showMantras, setShowMantras] = useState(true);
  const [bellRinging, setBellRinging] = useState(false);

  const roomName = `PanditJi-Puja-${bookingId || 'Live'}`;
  const meetingUrl = `https://meet.jit.si/${encodeURIComponent(roomName)}#config.prejoinPageEnabled=false&config.disableDeepLinking=true`;

  const handleRingBell = () => {
    setBellRinging(true);
    toast.success('🔔 Sacred temple bell resonated across the puja stream!', {
      icon: '🔔'
    });
    setTimeout(() => setBellRinging(false), 1200);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('E-Puja Live Stream link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col text-white">
      {/* Header */}
      <header className="bg-gray-900/90 backdrop-blur-md border-b border-gray-800 px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-devotional-saffron/20 border border-devotional-saffron/40 text-devotional-saffron flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-bold text-white">
                Live Vedic E-Puja Stream
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-600/80 text-white animate-pulse">
                ● LIVE HD
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono">Session ID: {bookingId || 'DEMO-LIVE'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handleRingBell}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 transition-all flex items-center gap-1.5 ${
              bellRinging ? 'scale-110 ring-2 ring-amber-400' : ''
            }`}
          >
            🔔 Ring Temple Bell
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors"
            title="Invite Family"
          >
            <Share2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigate('/bhakt/dashboard')}
            className="px-3 sm:px-4 py-1.5 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-all flex items-center gap-1.5 shadow-sm"
          >
            <PhoneOff className="w-3.5 h-3.5" /> Leave Room
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-4 gap-4 max-w-7xl mx-auto w-full">
        {/* Video Canvas */}
        <div className="lg:col-span-3 h-[65vh] lg:h-[calc(100vh-180px)] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-black relative">
          <iframe
            title="PanditJi live puja stream"
            src={meetingUrl}
            className="w-full h-full border-0"
            allow="camera; microphone; fullscreen; display-capture; autoplay"
          />
        </div>

        {/* Chanting & Ritual Companion Sidebar */}
        <div className="lg:col-span-1 flex flex-col justify-between space-y-4 bg-gray-900/60 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-gray-800 h-auto lg:h-[calc(100vh-180px)] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="font-display font-bold text-sm text-devotional-gold flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Sacred Chanting Guide
              </h3>
              <span className="text-[10px] text-gray-400 font-mono">Devanagari</span>
            </div>

            {/* Mantras Tabs */}
            <div className="flex gap-1 bg-gray-950 p-1 rounded-xl">
              {MANTRAS.map((m, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveMantra(idx)}
                  className={`flex-1 py-1.5 text-[11px] font-semibold rounded-lg transition-all ${
                    activeMantra === idx
                      ? 'bg-devotional-saffron text-white shadow-warm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {m.name.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Selected Mantra Display */}
            <div className="bg-gray-950/80 p-4 rounded-xl border border-amber-500/20 space-y-3">
              <h4 className="text-xs font-bold text-devotional-gold">{MANTRAS[activeMantra].name}</h4>
              <p className="font-serif text-base text-amber-200 leading-relaxed">
                {MANTRAS[activeMantra].sanskrit}
              </p>
              <p className="text-xs text-gray-400 italic">
                "{MANTRAS[activeMantra].meaning}"
              </p>
            </div>

            {/* Sanctity guidelines */}
            <div className="text-[11px] text-gray-400 space-y-1.5 bg-gray-800/40 p-3 rounded-xl border border-gray-700/40">
              <strong className="block text-gray-200 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-devotional-saffron" /> Devotee Protocols
              </strong>
              <p>• Light a diya / incense stick in front of your screen if possible.</p>
              <p>• Keep water and flowers ready for the Acharya's Sankalp instructions.</p>
            </div>
          </div>

          <div className="pt-2 text-center border-t border-gray-800">
            <span className="text-[11px] text-gray-500">
              256-Bit Encrypted Vedic Live Room • PanditJi
            </span>
          </div>
        </div>
      </main>

      {/* Footer Ribbon */}
      <footer className="bg-devotional-saffron/90 backdrop-blur-md px-4 py-2 text-center text-xs font-medium text-white">
        Om Namah Shivaya • Live Puja Session active • Please maintain sanctity throughout the ritual.
      </footer>
    </div>
  );
};

export default VideoCall;
