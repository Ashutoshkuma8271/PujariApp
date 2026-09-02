import { pujaTypes, pandits as initialPandits } from '../data/mockData';

const PUJAS_STORAGE_KEY = 'pujari_app_pujas_v1';
const PANDITS_STORAGE_KEY = 'admin_pandits_cache';
const BOOKINGS_STORAGE_KEY = 'pujari_app_bookings_v1';
const USERS_STORAGE_KEY = 'pujari_app_users_v1';
const SYSTEM_CONFIG_KEY = 'pujari_app_config_v1';

// Initialize and get Pujas
export const getLivePujas = () => {
  try {
    const saved = localStorage.getItem(PUJAS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read pujas', e);
  }
  localStorage.setItem(PUJAS_STORAGE_KEY, JSON.stringify(pujaTypes));
  return pujaTypes;
};

export const saveLivePujas = (pujas) => {
  localStorage.setItem(PUJAS_STORAGE_KEY, JSON.stringify(pujas));
  window.dispatchEvent(new CustomEvent('pujari_data_updated', { detail: { type: 'pujas', data: pujas } }));
};

export const addLivePuja = (newPuja) => {
  const list = getLivePujas();
  const created = {
    ...newPuja,
    id: Date.now(),
    benefits: Array.isArray(newPuja.benefits) ? newPuja.benefits : (newPuja.benefits || '').split(',').map(b => b.trim()).filter(Boolean),
    samagriCount: Number(newPuja.samagriCount) || 18,
    startingPrice: Number(newPuja.startingPrice) || 2100,
  };
  const updated = [created, ...list];
  saveLivePujas(updated);
  return created;
};

export const updateLivePuja = (pujaId, updateData) => {
  const list = getLivePujas();
  const updated = list.map(p => p.id === Number(pujaId) || p.id === pujaId ? { ...p, ...updateData } : p);
  saveLivePujas(updated);
  return updated;
};

export const deleteLivePuja = (pujaId) => {
  const list = getLivePujas();
  const updated = list.filter(p => p.id !== Number(pujaId) && p.id !== pujaId);
  saveLivePujas(updated);
  return updated;
};

// Initialize and get Pandits
export const getLivePandits = () => {
  try {
    const saved = localStorage.getItem(PANDITS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read pandits', e);
  }

  const defaultPandits = [
    ...initialPandits.map(p => ({ ...p, status: 'approved' })),
    {
      id: 'pandit-pending-01',
      name: 'Pt. Keshav Shastri',
      title: 'Veda Vibhushan & Karmakand Acharya',
      email: 'pandit.pending@panditji.com',
      phone: '+91 98765 43210',
      city: 'Haridwar',
      state: 'Uttarakhand',
      experience: 14,
      gurukul: 'Sampurnanand Sanskrit University, Varanasi',
      specialization: ['Grih Pravesh', 'Rudrabhishek', 'Vastu Shanti'],
      status: 'pending',
      appliedAt: '2026-09-01',
      rating: 4.8,
      reviews: 42,
      idProof: 'Aadhaar / Gurukul Degree Verified',
      about: '14 years of rigorous Vedic Hawan & Karmakand experience. Fluent in Sanskrit, Hindi and English.',
      verified: false,
    },
    {
      id: 'pandit-pending-02',
      name: 'Acharya Trilokinath Jha',
      title: 'Jyotish Praveen & Shubh Muhurat Specialist',
      email: 'triloki.jha@gmail.com',
      phone: '+91 91234 56789',
      city: 'Ayodhya',
      state: 'Uttar Pradesh',
      experience: 9,
      gurukul: 'Kashi Vidyapeeth',
      specialization: ['Navagraha Shanti', 'Vivah Sanskar', 'Kundali Dosh'],
      status: 'pending',
      appliedAt: '2026-09-02',
      rating: 4.7,
      reviews: 28,
      idProof: 'Sanskrit Parishad Certificate',
      about: 'Specialist in authentic Vivah Sanskar and Hawan Yajna.',
      verified: false,
    }
  ];

  localStorage.setItem(PANDITS_STORAGE_KEY, JSON.stringify(defaultPandits));
  return defaultPandits;
};

export const saveLivePandits = (panditsList) => {
  localStorage.setItem(PANDITS_STORAGE_KEY, JSON.stringify(panditsList));
  window.dispatchEvent(new CustomEvent('pujari_data_updated', { detail: { type: 'pandits', data: panditsList } }));
};

export const updatePanditStatusLive = (panditId, newStatus) => {
  const list = getLivePandits();
  const updated = list.map(p => {
    if (p.id === panditId || p.id === Number(panditId)) {
      return { ...p, status: newStatus, verified: newStatus === 'approved' };
    }
    return p;
  });
  saveLivePandits(updated);
  return updated;
};

// Bookings
export const getLiveBookings = () => {
  try {
    const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read bookings', e);
  }
  const defaultBookings = [
    {
      id: 'BK-2026-891',
      devoteeName: 'Aarav Sharma',
      devoteeEmail: 'bhakt.demo@panditji.com',
      pujaName: 'Grih Pravesh Puja',
      panditName: 'Acharya Ramanuj Shastri',
      date: '2026-09-15',
      time: '09:30 AM',
      amount: 5100,
      status: 'confirmed',
      escrowStatus: 'held',
      type: 'In-Person',
      location: 'Varanasi',
      samagriSelected: true
    },
    {
      id: 'BK-2026-892',
      devoteeName: 'Ananya Kulkarni',
      devoteeEmail: 'ananya.k@gmail.com',
      pujaName: 'Rudrabhishek Puja',
      panditName: 'Pt. Vidyadhar Vedpathak',
      date: '2026-09-18',
      time: '07:00 AM',
      amount: 4100,
      status: 'confirmed',
      escrowStatus: 'held',
      type: 'Live E-Puja',
      location: 'London, UK (Online)',
      samagriSelected: false
    },
    {
      id: 'BK-2026-890',
      devoteeName: 'Vikram Mehra',
      devoteeEmail: 'vikram.m@outlook.com',
      pujaName: 'Satyanarayan Katha',
      panditName: 'Pt. Devdutt Joshi',
      date: '2026-09-02',
      time: '04:00 PM',
      amount: 3100,
      status: 'completed',
      escrowStatus: 'disbursed',
      type: 'In-Person',
      location: 'Delhi NCR',
      samagriSelected: true
    }
  ];
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(defaultBookings));
  return defaultBookings;
};

export const saveLiveBookings = (bookings) => {
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  window.dispatchEvent(new CustomEvent('pujari_data_updated', { detail: { type: 'bookings', data: bookings } }));
};

export const updateBookingEscrowStatus = (bookingId, escrowStatus, bookingStatus) => {
  const list = getLiveBookings();
  const updated = list.map(b => {
    if (b.id === bookingId) {
      return { 
        ...b, 
        escrowStatus: escrowStatus || b.escrowStatus, 
        status: bookingStatus || b.status 
      };
    }
    return b;
  });
  saveLiveBookings(updated);
  return updated;
};

// Registered Devotees
export const getLiveDevotees = () => {
  try {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read devotees', e);
  }

  const defaultDevotees = [
    {
      id: 'usr-devotee-101',
      name: 'Aarav Sharma',
      email: 'bhakt.demo@panditji.com',
      phone: '+91 98765 01234',
      city: 'Varanasi',
      userType: 'bhakt',
      status: 'active',
      joinedAt: '2026-08-14',
      totalBookings: 3,
      totalDakshina: 12300,
      avatar: '🙏'
    },
    {
      id: 'usr-devotee-102',
      name: 'Ananya Kulkarni',
      email: 'ananya.k@gmail.com',
      phone: '+44 7911 123456',
      city: 'London / Pune',
      userType: 'bhakt',
      status: 'active',
      joinedAt: '2026-08-20',
      totalBookings: 2,
      totalDakshina: 8200,
      avatar: '🪷'
    },
    {
      id: 'usr-devotee-103',
      name: 'Vikram Mehra',
      email: 'vikram.m@outlook.com',
      phone: '+91 98110 55678',
      city: 'Delhi NCR',
      userType: 'bhakt',
      status: 'active',
      joinedAt: '2026-08-28',
      totalBookings: 1,
      totalDakshina: 3100,
      avatar: '🕉️'
    },
    {
      id: 'usr-devotee-104',
      name: 'Priyanka Iyer',
      email: 'priyanka.iyer@gmail.com',
      phone: '+91 94440 98765',
      city: 'Bengaluru',
      userType: 'bhakt',
      status: 'active',
      joinedAt: '2026-09-01',
      totalBookings: 2,
      totalDakshina: 7500,
      avatar: '🌸'
    },
    {
      id: 'usr-devotee-105',
      name: 'Rohit Deshmukh',
      email: 'rohit.deshmukh@gmail.com',
      phone: '+91 97654 32109',
      city: 'Mumbai',
      userType: 'bhakt',
      status: 'active',
      joinedAt: '2026-09-02',
      totalBookings: 1,
      totalDakshina: 5100,
      avatar: '✨'
    }
  ];

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultDevotees));
  return defaultDevotees;
};

export const saveLiveDevotees = (devotees) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(devotees));
  window.dispatchEvent(new CustomEvent('pujari_data_updated', { detail: { type: 'users', data: devotees } }));
};

// Platform System Announcements & Settings
export const getPlatformConfig = () => {
  try {
    const saved = localStorage.getItem(SYSTEM_CONFIG_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to read config', e);
  }
  const defaultConf = {
    announcementText: 'Trusted by 10,000+ Devotees Worldwide',
    supportNumber: '+91 1800 890 2026',
    supportEmail: 'blessings@pujariapp.com',
    platformFeePercent: 5,
    dakshinaEscrowEnabled: true,
    emergencyBroadcast: '',
  };
  localStorage.setItem(SYSTEM_CONFIG_KEY, JSON.stringify(defaultConf));
  return defaultConf;
};

export const savePlatformConfig = (conf) => {
  localStorage.setItem(SYSTEM_CONFIG_KEY, JSON.stringify(conf));
  window.dispatchEvent(new CustomEvent('pujari_data_updated', { detail: { type: 'config', data: conf } }));
};
