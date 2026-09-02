import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  ShieldCheck, 
  Users, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  Eye, 
  Clock, 
  MapPin, 
  Award, 
  Lock, 
  Check, 
  X, 
  RefreshCw,
  Sparkles,
  TrendingUp,
  FileText,
  Plus,
  Trash2,
  Edit3,
  Megaphone,
  Radio,
  Sliders,
  Settings,
  Shield,
  Layers,
  Save,
  UserCheck,
  UserX,
  Phone,
  Mail,
  Activity
} from 'lucide-react';
import { 
  getLivePujas, 
  addLivePuja, 
  updateLivePuja, 
  deleteLivePuja,
  getLivePandits, 
  updatePanditStatusLive,
  getLiveBookings,
  updateBookingEscrowStatus,
  getLiveDevotees,
  saveLiveDevotees,
  getPlatformConfig,
  savePlatformConfig
} from '../services/dataService';
import { logout } from '../features/auth/authSlice';
import { signOut } from '../services/authService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, userType } = useSelector((state) => state.auth);

  // Active Management Tab: 'users' (Consolidated View) | 'pandits' | 'pujas' | 'bookings' | 'settings'
  const [activeTab, setActiveTab] = useState('users');
  
  // Real-time dynamic states synced across platform
  const [panditsList, setPanditsList] = useState([]);
  const [devoteesList, setDevoteesList] = useState([]);
  const [pujasList, setPujasList] = useState([]);
  const [bookingsList, setBookingsList] = useState([]);
  const [platformConfig, setPlatformConfig] = useState(getPlatformConfig());

  // Filters & Search for Consolidated Users
  const [userRoleFilter, setUserRoleFilter] = useState('all'); // 'all' | 'bhakt' | 'pandit' | 'pending_pandit'
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedUserDetail, setSelectedUserDetail] = useState(null);

  // Filters & Search for Pandits
  const [panditFilterStatus, setPanditFilterStatus] = useState('all');
  const [panditSearch, setPanditSearch] = useState('');
  const [selectedPanditModal, setSelectedPanditModal] = useState(null);

  // Puja Management Modal / Form State
  const [pujaModalOpen, setPujaModalOpen] = useState(false);
  const [editingPuja, setEditingPuja] = useState(null);
  const [pujaFormData, setPujaFormData] = useState({
    name: '',
    category: 'Religious',
    duration: '2-3 hours',
    startingPrice: 3100,
    benefits: 'Brings peace, Purifies home, Positive energy',
    samagriCount: 24,
    description: '',
    icon: '🕉️',
    image: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
  });

  // Load all live dataset
  const refreshAllData = () => {
    setPanditsList(getLivePandits());
    setDevoteesList(getLiveDevotees());
    setPujasList(getLivePujas());
    setBookingsList(getLiveBookings());
    setPlatformConfig(getPlatformConfig());
  };

  useEffect(() => {
    refreshAllData();

    const handleDataUpdate = () => {
      refreshAllData();
    };
    window.addEventListener('pujari_data_updated', handleDataUpdate);
    return () => window.removeEventListener('pujari_data_updated', handleDataUpdate);
  }, []);

  // 1. Pandit Status Update
  const handleUpdatePanditStatus = (panditId, newStatus) => {
    const updated = updatePanditStatusLive(panditId, newStatus);
    setPanditsList(updated);
    if (newStatus === 'approved') {
      toast.success('Pandit verified! Profile is now active on the public catalog.');
    } else if (newStatus === 'rejected') {
      toast.error('Pandit application status updated to rejected.');
    } else {
      toast('Status updated successfully');
    }
    setSelectedPanditModal(null);
  };

  // 2. Puja Management Handlers
  const handleOpenPujaModal = (puja = null) => {
    if (puja) {
      setEditingPuja(puja);
      setPujaFormData({
        name: puja.name || '',
        category: puja.category || 'Religious',
        duration: puja.duration || '2-3 hours',
        startingPrice: puja.startingPrice || 3100,
        benefits: Array.isArray(puja.benefits) ? puja.benefits.join(', ') : (puja.benefits || ''),
        samagriCount: puja.samagriCount || 24,
        description: puja.description || '',
        icon: puja.icon || '🕉️',
        image: puja.image || 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
      });
    } else {
      setEditingPuja(null);
      setPujaFormData({
        name: '',
        category: 'Religious',
        duration: '2-3 hours',
        startingPrice: 3100,
        benefits: 'Family peace, Spiritual upliftment, Divine blessings',
        samagriCount: 24,
        description: '',
        icon: '🪷',
        image: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
      });
    }
    setPujaModalOpen(true);
  };

  const handleSavePuja = (e) => {
    e.preventDefault();
    if (!pujaFormData.name) {
      toast.error('Puja ceremony name is required');
      return;
    }

    if (editingPuja) {
      const updated = updateLivePuja(editingPuja.id, {
        ...pujaFormData,
        benefits: pujaFormData.benefits.split(',').map(b => b.trim()).filter(Boolean),
        startingPrice: Number(pujaFormData.startingPrice) || 3100,
        samagriCount: Number(pujaFormData.samagriCount) || 24,
      });
      setPujasList(updated);
      toast.success('Puja updated in real-time across the platform!');
    } else {
      const created = addLivePuja(pujaFormData);
      setPujasList(getLivePujas());
      toast.success(`"${created.name}" added to ceremony catalog!`);
    }
    setPujaModalOpen(false);
  };

  const handleDeletePuja = (pujaId, pujaName) => {
    if (window.confirm(`Are you sure you want to remove "${pujaName}" from the platform?`)) {
      const updated = deleteLivePuja(pujaId);
      setPujasList(updated);
      toast.success(`"${pujaName}" removed.`);
    }
  };

  // 3. Escrow & Booking Actions
  const handleDisburseEscrow = (bookingId) => {
    const updated = updateBookingEscrowStatus(bookingId, 'disbursed', 'completed');
    setBookingsList(updated);
    toast.success(`Escrow Dakshina disbursed for booking ${bookingId}`);
  };

  // 4. Platform Settings Update
  const handleSaveSettings = (e) => {
    e.preventDefault();
    savePlatformConfig(platformConfig);
    toast.success('Platform announcements and configurations broadcasted successfully!');
  };

  const handleAdminLogout = async () => {
    await signOut();
    dispatch(logout());
    toast.success('Admin signed out');
    navigate('/admin/auth');
  };

  // Consolidated Users Aggregation (Devotees + Pandits)
  const consolidatedUsers = [
    ...devoteesList.map(d => ({
      id: d.id,
      name: d.name,
      email: d.email,
      phone: d.phone,
      city: d.city,
      role: 'Devotee',
      roleType: 'bhakt',
      status: d.status || 'active',
      joinedAt: d.joinedAt || '2026-08-15',
      totalBookings: d.totalBookings || 1,
      totalDakshina: d.totalDakshina || 3100,
      avatar: d.avatar || '🙏',
      details: 'Registered Devotee / Bhakt account',
      raw: d
    })),
    ...panditsList.map(p => ({
      id: p.id,
      name: p.name,
      email: p.email || `${p.name.toLowerCase().replace(/[^a-z]/g, '')}@panditji.com`,
      phone: p.phone || '+91 98765 43210',
      city: p.city || (typeof p.location === 'object' ? p.location?.city : p.location) || 'Varanasi',
      role: 'Vedic Pandit',
      roleType: 'pandit',
      status: p.status === 'approved' ? 'verified' : (p.status === 'pending' ? 'pending_verification' : 'rejected'),
      joinedAt: p.appliedAt || '2026-08-01',
      totalBookings: p.reviews ? Math.floor(p.reviews * 1.5) : 18,
      totalDakshina: p.rating ? Math.floor(p.rating * 14000) : 48000,
      avatar: '📿',
      details: `${p.experience || 10} yrs experience • ${p.gurukul || 'Vedic Vidyapeeth'}`,
      raw: p
    }))
  ];

  // Filter Consolidated Users
  const filteredUsers = consolidatedUsers.filter(u => {
    const matchesRole = 
      userRoleFilter === 'all' || 
      (userRoleFilter === 'bhakt' && u.roleType === 'bhakt') ||
      (userRoleFilter === 'pandit' && u.roleType === 'pandit') ||
      (userRoleFilter === 'pending_pandit' && u.status === 'pending_verification');

    const matchesSearch = 
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.city.toLowerCase().includes(userSearchQuery.toLowerCase());

    return matchesRole && matchesSearch;
  });

  // Filtered Pandits for Pandit Approvals Tab
  const filteredPandits = panditsList.filter(p => {
    const matchesFilter = panditFilterStatus === 'all' || p.status === panditFilterStatus;
    const matchesSearch = p.name.toLowerCase().includes(panditSearch.toLowerCase()) || 
                          (p.city && p.city.toLowerCase().includes(panditSearch.toLowerCase())) ||
                          (p.email && p.email.toLowerCase().includes(panditSearch.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  // Statistical calculations
  const stats = {
    totalDevotees: devoteesList.length,
    totalPandits: panditsList.length,
    pendingPandits: panditsList.filter(p => p.status === 'pending').length,
    approvedPandits: panditsList.filter(p => p.status === 'approved').length,
    totalPujas: pujasList.length,
    totalBookings: bookingsList.length,
    totalCompletedBookings: bookingsList.filter(b => b.status === 'completed').length,
    totalEscrowHeld: bookingsList.filter(b => b.escrowStatus === 'held').reduce((acc, curr) => acc + (curr.amount || 0), 0),
    totalRevenue: bookingsList.reduce((acc, curr) => acc + (curr.amount || 0), 0) + 185000,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 text-left selection:bg-amber-500">
      
      {/* ── Top SuperAdmin Header ── */}
      <div className="bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 text-white p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              Platform Super Admin Control Center
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Admin Governance & Analytics
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl leading-relaxed">
              Consolidated view of all registered devotees, Vedic Purohits, live ritual bookings, and escrow security pools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-gray-800/90 border border-gray-700 px-4 py-2 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Admin Account</p>
              <p className="text-xs sm:text-sm font-bold text-amber-400">{user?.email || 'admin@pujariapp.com'}</p>
            </div>
            <button
              type="button"
              onClick={handleAdminLogout}
              className="px-4 py-2.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* ── 4 Top KPI Statistical Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-800">
          
          <div className="bg-gray-900/90 p-4 sm:p-5 rounded-2xl border border-gray-800 shadow-sm">
            <div className="flex items-center justify-between text-gray-400 text-xs">
              <span className="font-bold uppercase tracking-wider">Registered Devotees</span>
              <Users className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white mt-1.5">{stats.totalDevotees}</p>
            <span className="text-[11px] text-emerald-400 font-semibold">Active Bhakt Profiles</span>
          </div>

          <div className="bg-gray-900/90 p-4 sm:p-5 rounded-2xl border border-gray-800 shadow-sm">
            <div className="flex items-center justify-between text-gray-400 text-xs">
              <span className="font-bold uppercase tracking-wider">Verified Pandits</span>
              <Award className="w-4 h-4 text-devotional-saffron" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white mt-1.5">{stats.approvedPandits} / {stats.totalPandits}</p>
            <span className="text-[11px] text-amber-400 font-semibold">
              {stats.pendingPandits > 0 ? `${stats.pendingPandits} Pending Approval` : 'All Verified'}
            </span>
          </div>

          <div className="bg-gray-900/90 p-4 sm:p-5 rounded-2xl border border-gray-800 shadow-sm">
            <div className="flex items-center justify-between text-gray-400 text-xs">
              <span className="font-bold uppercase tracking-wider">Total Bookings</span>
              <Calendar className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white mt-1.5">{stats.totalBookings}</p>
            <span className="text-[11px] text-emerald-400 font-semibold">
              {stats.totalCompletedBookings} Completed Rituals
            </span>
          </div>

          <div className="bg-gray-900/90 p-4 sm:p-5 rounded-2xl border border-gray-800 shadow-sm">
            <div className="flex items-center justify-between text-gray-400 text-xs">
              <span className="font-bold uppercase tracking-wider">Escrow Held Pool</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1.5">₹{stats.totalEscrowHeld.toLocaleString()}</p>
            <span className="text-[11px] text-gray-400 font-semibold">100% Dakshina Protected</span>
          </div>

        </div>

      </div>

      {/* ── Main Navigation Tabs ── */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 gap-2 sm:gap-6 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveTab('users')}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'users'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>All Registered Users ({consolidatedUsers.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('pandits')}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'pandits'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Pandit Approvals ({panditsList.length})</span>
          {stats.pendingPandits > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-red-500 text-white font-extrabold animate-pulse">
              {stats.pendingPandits}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('pujas')}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'pujas'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Ceremony Catalog ({pujasList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('bookings')}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'bookings'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Live Bookings & Escrow ({bookingsList.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'settings'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>Platform Broadcast</span>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TAB 1: CONSOLIDATED REGISTERED USERS (DEVOTEES & PANDITS)
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          
          {/* Controls Bar: Search & Role Filters */}
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-5 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search users by name, email, or city..."
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
              />
            </div>

            {/* Role Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase hidden sm:inline">Role:</span>
              {[
                { label: 'All Users', val: 'all' },
                { label: 'Devotees (Bhakt)', val: 'bhakt' },
                { label: 'Vedic Pandits', val: 'pandit' },
                { label: 'Pending Approvals', val: 'pending_pandit' }
              ].map((filter) => (
                <button
                  key={filter.val}
                  type="button"
                  onClick={() => setUserRoleFilter(filter.val)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    userRoleFilter === filter.val
                      ? 'bg-gradient-to-r from-devotional-saffron to-[#EA580C] text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

          </div>

          {/* Consolidated Users Table */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-orange-50/70 dark:bg-gray-800/60 text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-orange-100 dark:border-gray-800">
                    <th className="py-4 px-6">User Profile</th>
                    <th className="py-4 px-6">Role & Status</th>
                    <th className="py-4 px-6">Location & Contact</th>
                    <th className="py-4 px-6">Activity & Bookings</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-xs sm:text-sm font-medium">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">
                        No registered users matching the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((item) => (
                      <tr key={item.id} className="hover:bg-orange-50/40 dark:hover:bg-gray-800/40 transition-colors">
                        
                        {/* Profile Info */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-100 to-orange-200 dark:from-gray-800 dark:to-gray-700 text-xl flex items-center justify-center shrink-0 border border-orange-200 dark:border-gray-700 shadow-xs">
                              {item.avatar}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                                {item.name}
                                {item.status === 'verified' && (
                                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" title="Gurukul Certified" />
                                )}
                              </p>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{item.email}</span>
                            </div>
                          </div>
                        </td>

                        {/* Role & Status Badge */}
                        <td className="py-4 px-6">
                          <div className="space-y-1">
                            <span className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                              item.roleType === 'pandit'
                                ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                                : 'bg-orange-100 dark:bg-orange-950/80 text-devotional-saffron border border-orange-200 dark:border-orange-800'
                            }`}>
                              {item.role}
                            </span>
                            <div>
                              <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                                item.status === 'verified' || item.status === 'active'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : item.status === 'pending_verification'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-rose-600'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  item.status === 'verified' || item.status === 'active'
                                    ? 'bg-emerald-500'
                                    : item.status === 'pending_verification'
                                    ? 'bg-amber-500 animate-pulse'
                                    : 'bg-rose-500'
                                }`} />
                                {item.status === 'verified' ? 'Gurukul Verified' : (item.status === 'active' ? 'Active Devotee' : 'Pending Review')}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Location & Contact */}
                        <td className="py-4 px-6">
                          <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-devotional-saffron" />
                            {item.city}
                          </p>
                          <span className="text-xs text-gray-500">{item.phone}</span>
                        </td>

                        {/* Activity */}
                        <td className="py-4 px-6">
                          <p className="font-bold text-gray-900 dark:text-white">
                            {item.totalBookings} {item.roleType === 'pandit' ? 'Pujas Conducted' : 'Bookings Made'}
                          </p>
                          <span className="text-xs text-devotional-saffron font-bold">
                            ₹{item.totalDakshina.toLocaleString()} Dakshina Total
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedUserDetail(item)}
                              className="px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-orange-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Details
                            </button>
                            
                            {item.status === 'pending_verification' && (
                              <button
                                type="button"
                                onClick={() => handleUpdatePanditStatus(item.id, 'approved')}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                          </div>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 2: PANDIT APPROVALS QUEUE
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'pandits' && (
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-5 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Acharyas by name, city, or email..."
                value={panditSearch}
                onChange={(e) => setPanditSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-devotional-saffron"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase hidden sm:inline">Filter:</span>
              {['all', 'pending', 'approved', 'rejected'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setPanditFilterStatus(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    panditFilterStatus === st
                      ? 'bg-amber-500 text-gray-950 shadow-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-orange-50/70 dark:bg-gray-800/60 text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-orange-100 dark:border-gray-800">
                    <th className="py-4 px-6">Acharya Details</th>
                    <th className="py-4 px-6">Location & Gurukul</th>
                    <th className="py-4 px-6">Experience & Specialization</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-xs sm:text-sm font-medium">
                  {filteredPandits.map((pandit) => (
                    <tr key={pandit.id} className="hover:bg-orange-50/40 dark:hover:bg-gray-800/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                            {pandit.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                              {pandit.name}
                              {pandit.status === 'approved' && (
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" title="Verified Acharya" />
                              )}
                            </p>
                            <span className="text-xs text-gray-500">{pandit.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-devotional-saffron" />
                          {pandit.city || (typeof pandit.location === 'object' ? pandit.location?.city : pandit.location) || 'Varanasi'}
                        </p>
                        <span className="text-xs text-gray-400 line-clamp-1">{pandit.education || pandit.gurukul || 'Sampurnanand Sanskrit Univ'}</span>
                      </td>

                      <td className="py-4 px-6">
                        <span className="font-bold text-gray-800 dark:text-gray-200">{pandit.experience || 10} Years</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {(pandit.specialization || ['Grih Pravesh', 'Rudrabhishek']).slice(0, 2).map((s, i) => (
                            <span key={i} className="px-2 py-0.5 rounded text-[10px] bg-orange-100 dark:bg-gray-800 text-devotional-saffron font-bold">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          pandit.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : pandit.status === 'pending'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 animate-pulse'
                            : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        }`}>
                          {pandit.status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                          {pandit.status === 'pending' && <Clock className="w-3 h-3" />}
                          {pandit.status === 'rejected' && <XCircle className="w-3 h-3" />}
                          {pandit.status || 'pending'}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedPanditModal(pandit)}
                            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 cursor-pointer"
                            title="View Dossier"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {pandit.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => handleUpdatePanditStatus(pandit.id, 'approved')}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" /> Approve
                            </button>
                          )}

                          {pandit.status === 'approved' && (
                            <button
                              type="button"
                              onClick={() => handleUpdatePanditStatus(pandit.id, 'rejected')}
                              className="px-3 py-1.5 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-600 hover:bg-red-200 text-xs font-bold cursor-pointer"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 3: PUJA CATALOG MANAGER
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'pujas' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Vedic Ceremony & Havan Catalog
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Add, modify pricing, or adjust samagri counts. All changes update instantly on Devotee and Pandit portals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenPujaModal()}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-devotional-saffron to-orange-600 hover:opacity-95 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-warm cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" /> Add New Sacred Puja
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pujasList.map((puja) => (
              <div key={puja.id} className="bg-white dark:bg-gray-900 rounded-3xl border border-orange-100 dark:border-gray-800 shadow-md p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{puja.icon || '🪷'}</span>
                      <div>
                        <h4 className="font-display text-base font-bold text-gray-900 dark:text-white">{puja.name}</h4>
                        <span className="text-[11px] font-bold text-devotional-saffron uppercase tracking-wider">{puja.category}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-500">{puja.duration}</span>
                  </div>

                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-3 line-clamp-2">
                    {puja.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-semibold">
                    <span className="text-gray-500">{puja.samagriCount || 24} Hawan Items</span>
                    <span className="font-extrabold text-devotional-saffron text-sm">₹{puja.startingPrice?.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => handleOpenPujaModal(puja)}
                    className="flex-1 py-2 rounded-xl bg-orange-50 dark:bg-gray-800 hover:bg-orange-100 text-devotional-saffron font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePuja(puja.id, puja.name)}
                    className="p-2 rounded-xl bg-red-50 dark:bg-red-950/60 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
                    title="Delete Puja"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 4: LIVE BOOKINGS & ESCROW
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'bookings' && (
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Platform Bookings & Escrow Governance
              </h3>
              <p className="text-xs text-gray-500">
                Oversee live booking status and disburse Dakshina escrow deposits to Pandits upon ceremony completion.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200">
              100% Escrow Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-orange-50/70 dark:bg-gray-800/60 text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="py-4 px-6">Booking ID & Puja</th>
                  <th className="py-4 px-6">Devotee</th>
                  <th className="py-4 px-6">Assigned Acharya</th>
                  <th className="py-4 px-6">Date & Type</th>
                  <th className="py-4 px-6">Dakshina & Escrow</th>
                  <th className="py-4 px-6 text-right">Escrow Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-xs sm:text-sm font-medium">
                {bookingsList.map((b) => (
                  <tr key={b.id} className="hover:bg-orange-50/40 dark:hover:bg-gray-800/40">
                    <td className="py-4 px-6">
                      <p className="font-bold text-gray-900 dark:text-white">{b.pujaName}</p>
                      <span className="text-xs text-gray-400 font-mono">{b.id}</span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-gray-900 dark:text-white">{b.devoteeName}</p>
                      <p className="text-xs text-gray-500">{b.devoteeEmail}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-gray-900 dark:text-white">{b.panditName}</p>
                      <span className="text-xs text-emerald-600">Verified Purohit</span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-bold">{b.date} at {b.time}</p>
                      <span className="text-xs text-devotional-saffron font-semibold">{b.type} ({b.location})</span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-extrabold text-devotional-saffron text-base">₹{b.amount.toLocaleString()}</p>
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        b.escrowStatus === 'held' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {b.escrowStatus === 'held' ? '🔒 Held in Escrow' : '✓ Disbursed'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {b.escrowStatus === 'held' ? (
                        <button
                          type="button"
                          onClick={() => handleDisburseEscrow(b.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs cursor-pointer"
                        >
                          Disburse to Pandit
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 font-bold">Settled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 5: PLATFORM BROADCAST & CONFIG
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-xl max-w-2xl text-left">
          <div className="flex items-center gap-3 pb-6 border-b border-gray-100 dark:border-gray-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 flex items-center justify-center">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Live Broadcast & Platform Controls
              </h3>
              <p className="text-xs text-gray-500">
                Change site announcements and helpline numbers updated in real-time for all users.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-5 mt-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Header Top Bar Announcement Text
              </label>
              <input
                type="text"
                value={platformConfig.announcementText}
                onChange={(e) => setPlatformConfig({ ...platformConfig, announcementText: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                  24/7 Helpline Number
                </label>
                <input
                  type="text"
                  value={platformConfig.supportNumber}
                  onChange={(e) => setPlatformConfig({ ...platformConfig, supportNumber: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                  Official Support Email
                </label>
                <input
                  type="email"
                  value={platformConfig.supportEmail}
                  onChange={(e) => setPlatformConfig({ ...platformConfig, supportEmail: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                Platform Escrow Maintenance Fee (%)
              </label>
              <input
                type="number"
                value={platformConfig.platformFeePercent}
                onChange={(e) => setPlatformConfig({ ...platformConfig, platformFeePercent: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-semibold outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-95 text-gray-950 font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save & Broadcast Settings
            </button>
          </form>
        </div>
      )}

      {/* ── CONSOLIDATED USER DETAIL MODAL ── */}
      {selectedUserDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in text-left">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-orange-200 dark:border-gray-800 shadow-2xl space-y-5">
            <div className="flex items-start justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-gray-800 flex items-center justify-center text-2xl border border-orange-200">
                  {selectedUserDetail.avatar}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">{selectedUserDetail.name}</h3>
                  <span className="text-xs font-bold text-devotional-saffron uppercase tracking-wider">
                    {selectedUserDetail.role}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUserDetail(null)}
                className="p-1 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3 rounded-xl">
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">Email Address</span>
                  <span className="font-semibold text-gray-900 dark:text-white break-all">{selectedUserDetail.email}</span>
                </div>
                <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3 rounded-xl">
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">Phone</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedUserDetail.phone}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3 rounded-xl">
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">City</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedUserDetail.city}</span>
                </div>
                <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3 rounded-xl">
                  <span className="text-gray-400 text-[10px] font-bold uppercase block">Joined Date</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{selectedUserDetail.joinedAt}</span>
                </div>
              </div>

              <div className="bg-orange-50/40 dark:bg-gray-800/40 p-4 rounded-xl border border-orange-100 dark:border-gray-800">
                <span className="text-gray-400 text-[10px] font-bold uppercase block mb-1">Account Summary</span>
                <p className="text-gray-700 dark:text-gray-300 font-medium">
                  {selectedUserDetail.details}
                </p>
                <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between font-bold">
                  <span>Total Ceremonies:</span>
                  <span className="text-devotional-saffron">{selectedUserDetail.totalBookings}</span>
                </div>
                <div className="flex justify-between font-bold mt-1">
                  <span>Cumulative Dakshina:</span>
                  <span className="text-emerald-600">₹{selectedUserDetail.totalDakshina.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedUserDetail(null)}
                className="px-5 py-2.5 rounded-xl bg-gray-900 dark:bg-gray-800 text-white text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PUJA MODAL (CREATE / EDIT) ── */}
      {pujaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in text-left">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-orange-200 dark:border-gray-800 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                {editingPuja ? 'Edit Sacred Puja Ceremony' : 'Add New Sacred Ceremony'}
              </h3>
              <button
                type="button"
                onClick={() => setPujaModalOpen(false)}
                className="p-1 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePuja} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                  Puja Name
                </label>
                <input
                  type="text"
                  required
                  value={pujaFormData.name}
                  onChange={(e) => setPujaFormData({ ...pujaFormData, name: e.target.value })}
                  placeholder="e.g. Mahamrityunjaya Hawan"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={pujaFormData.category}
                    onChange={(e) => setPujaFormData({ ...pujaFormData, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none"
                  >
                    <option value="Life Events">Life Events</option>
                    <option value="Religious">Religious</option>
                    <option value="Dosha Nivaran">Dosha Nivaran</option>
                    <option value="Festivals">Festivals</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Starting Dakshina (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={pujaFormData.startingPrice}
                    onChange={(e) => setPujaFormData({ ...pujaFormData, startingPrice: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={pujaFormData.duration}
                    onChange={(e) => setPujaFormData({ ...pujaFormData, duration: e.target.value })}
                    placeholder="e.g. 3-4 hours"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Samagri Items Count
                  </label>
                  <input
                    type="number"
                    value={pujaFormData.samagriCount}
                    onChange={(e) => setPujaFormData({ ...pujaFormData, samagriCount: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                  Description & Spiritual Significance
                </label>
                <textarea
                  rows="3"
                  value={pujaFormData.description}
                  onChange={(e) => setPujaFormData({ ...pujaFormData, description: e.target.value })}
                  placeholder="Explain the Vedic vidhi and benefits..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                  Spiritual Benefits (comma separated)
                </label>
                <input
                  type="text"
                  value={pujaFormData.benefits}
                  onChange={(e) => setPujaFormData({ ...pujaFormData, benefits: e.target.value })}
                  placeholder="Removes dosha, Peace of mind, Prosperity"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setPujaModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-devotional-saffron text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  {editingPuja ? 'Update Puja' : 'Publish to Platform'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── PANDIT DOSSIER DETAIL MODAL ── */}
      {selectedPanditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in text-left">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-orange-200 dark:border-gray-800 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-devotional-saffron">Acharya Application Dossier</span>
                <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white">{selectedPanditModal.name}</h3>
                <p className="text-xs text-gray-500">{selectedPanditModal.email} • {selectedPanditModal.phone || '+91 98765 43210'}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPanditModal(null)}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3.5 rounded-2xl">
                <span className="text-gray-400 block text-[11px] font-bold uppercase">City & Location</span>
                <span className="font-bold text-gray-900 dark:text-white">{selectedPanditModal.city || 'Varanasi'}</span>
              </div>
              <div className="bg-orange-50/60 dark:bg-gray-800/60 p-3.5 rounded-2xl">
                <span className="text-gray-400 block text-[11px] font-bold uppercase">Experience</span>
                <span className="font-bold text-gray-900 dark:text-white">{selectedPanditModal.experience || 10} Years Karmakand</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-gray-400 block mb-1">Vedic Specializations</span>
              <div className="flex flex-wrap gap-1.5">
                {(selectedPanditModal.specialization || ['Grih Pravesh', 'Rudrabhishek', 'Vastu Shanti']).map((s, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-orange-100 dark:bg-gray-800 text-devotional-saffron font-bold text-xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-gray-400 block mb-1">Gurukul Education & Degree</span>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-semibold bg-gray-50 dark:bg-gray-800/40 p-3 rounded-xl border border-gray-100 dark:border-gray-800">
                {selectedPanditModal.education || selectedPanditModal.gurukul || 'Sampurnanand Sanskrit Vishwavidyalaya, Acharya in Shukla Yajurveda'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                type="button"
                onClick={() => setSelectedPanditModal(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 dark:text-gray-300 cursor-pointer"
              >
                Close
              </button>
              {selectedPanditModal.status !== 'approved' && (
                <button
                  type="button"
                  onClick={() => handleUpdatePanditStatus(selectedPanditModal.id, 'approved')}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  Verify & Approve Pandit
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
