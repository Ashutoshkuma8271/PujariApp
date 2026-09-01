import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Award, 
  UserCheck, 
  MapPin, 
  BookOpen, 
  Phone, 
  Mail, 
  Sparkles,
  ExternalLink,
  Search
} from 'lucide-react';
import { setAuthorizationStatus } from '../features/auth/authSlice';
import { updatePanditAuthorizationStatus } from '../services/authService';
import BackButton from '../components/common/BackButton';

const INITIAL_APPLICANTS = [
  {
    id: 'PND-101',
    name: 'Acharya Vidyadhar Shastri',
    email: 'pandit.pending@panditji.com',
    phone: '+91 98234 56789',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    experience: '12 Years',
    specializations: ['Griha Pravesh', 'Rudrabhishek', 'Satyanarayan Katha', 'Kundali Matching'],
    languages: ['Sanskrit', 'Hindi', 'Bhojpuri'],
    education: 'Sampurnanand Sanskrit Vishwavidyalaya, Acharya Degree in Shukla Yajurveda',
    about: 'Devoted Vedic priest with 12+ years of authentic ritual execution. Fluent in traditional Vedic hymns and ceremonial samagri setup according to traditional Shastras.',
    status: 'pending',
    appliedDate: '2024-02-10',
    verifiedDocs: true,
  },
  {
    id: 'PND-102',
    name: 'Pandit Rameshwar Jha',
    email: 'rameshwar.jha@panditji.com',
    phone: '+91 94123 45678',
    city: 'Prayagraj',
    state: 'Uttar Pradesh',
    experience: '8 Years',
    specializations: ['Maha Mrityunjaya Jaap', 'Navgrah Shanti', 'Vastu Shanti'],
    languages: ['Hindi', 'Sanskrit', 'Maithili'],
    education: 'Kashi Vidyapeeth Shastri Certification',
    about: 'Specialized in Graha Shanti rituals, authentic chanting, and personalized puja guidance.',
    status: 'pending',
    appliedDate: '2024-02-12',
    verifiedDocs: true,
  },
  {
    id: 'PND-103',
    name: 'Shastri Govind Krishna Bhatt',
    email: 'pandit.shastri@panditji.com',
    phone: '+91 98111 22233',
    city: 'Haridwar',
    state: 'Uttarakhand',
    experience: '16 Years',
    specializations: ['Ganesh Puja', 'Lakshmi Puja', 'Vivah Sanskar', 'Shradh Karma'],
    languages: ['Sanskrit', 'Hindi', 'English', 'Gujarati'],
    education: 'Gurukul Kangri Vishwavidyalaya Gold Medalist',
    about: 'Experienced purohit performing online e-pujas and in-person rituals with precise Vedic mantras.',
    status: 'approved',
    appliedDate: '2024-01-18',
    verifiedDocs: true,
  }
];

const AdminPanditApproval = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);
  const [applicants, setApplicants] = useState(() => {
    const saved = localStorage.getItem('pandit_applicants');
    return saved ? JSON.parse(saved) : INITIAL_APPLICANTS;
  });
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = applicants.map((app) => 
        app.id === id ? { ...app, status: newStatus } : app
      );
      setApplicants(updated);
      localStorage.setItem('pandit_applicants', JSON.stringify(updated));

      // If current logged-in user matches this applicant email or user ID, sync auth state
      const target = applicants.find((a) => a.id === id);
      if (target && (authState.user?.email === target.email || authState.user?.id === target.id)) {
        dispatch(setAuthorizationStatus(newStatus));
      }

      // Supabase call
      try {
        await updatePanditAuthorizationStatus(id, newStatus);
      } catch (err) {
        // Fallback gracefully in demo/mock mode
      }

      if (newStatus === 'approved') {
        toast.success(`Approved ${target?.name}! Profile is now live & visible in search.`, {
          icon: '✨'
        });
      } else if (newStatus === 'rejected') {
        toast.error(`Application for ${target?.name} rejected.`);
      } else {
        toast.success(`Application set to ${newStatus}.`);
      }
    } catch (error) {
      toast.error('Could not update status');
    }
  };

  const filteredApplicants = applicants.filter((item) => {
    const matchesFilter = filter === 'all' ? true : item.status === filter;
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.specializations.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Dashboard" fallbackTo="/pandit/dashboard" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-orange-200/60 dark:border-gray-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-devotional-saffron/10 text-devotional-sacred border border-devotional-saffron/20 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Administrative Verification Portal
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Pandit Onboarding Approvals
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Verify credentials, Vedic lineage, certificates, and activate verified pandit profiles on PanditJi.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="stat-pill bg-white/90 dark:bg-gray-800/90 text-left border-orange-200 dark:border-gray-700 shadow-sm py-2 px-4">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">Pending Review</span>
              <span className="font-display text-xl font-bold text-amber-600">
                {applicants.filter((a) => a.status === 'pending').length}
              </span>
            </div>
            <div className="stat-pill bg-white/90 dark:bg-gray-800/90 text-left border-orange-200 dark:border-gray-700 shadow-sm py-2 px-4">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">Verified Live</span>
              <span className="font-display text-xl font-bold text-emerald-600">
                {applicants.filter((a) => a.status === 'approved').length}
              </span>
            </div>
          </div>
        </div>

        {/* Filter and Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1 rounded-xl bg-orange-50 dark:bg-gray-800 border border-orange-200 dark:border-gray-700 w-full sm:w-auto">
            {['all', 'pending', 'approved', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all capitalize ${
                  filter === tab
                    ? 'bg-devotional-saffron text-white shadow-warm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, city, puja..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 py-2.5"
            />
          </div>
        </div>

        {/* Applicants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApplicants.map((applicant) => (
            <div
              key={applicant.id}
              className={`card card-tilt-3d relative flex flex-col justify-between p-6 ${
                applicant.status === 'pending'
                  ? 'border-amber-300 dark:border-amber-700/60 bg-gradient-to-b from-amber-50/20 to-transparent'
                  : applicant.status === 'approved'
                  ? 'border-emerald-300 dark:border-emerald-700/60'
                  : 'border-red-300 dark:border-red-700/60'
              }`}
            >
              <div>
                {/* Status Badge & ID */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-gray-400">{applicant.id}</span>
                  <span
                    className={`badge ${
                      applicant.status === 'approved'
                        ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 border border-emerald-300'
                        : applicant.status === 'pending'
                        ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 border border-amber-300'
                        : 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 border border-red-300'
                    }`}
                  >
                    {applicant.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {applicant.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                    {applicant.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                    {applicant.status.toUpperCase()}
                  </span>
                </div>

                {/* Profile Header */}
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-devotional-saffron/20 to-devotional-gold/30 border border-devotional-saffron/30 flex items-center justify-center text-2xl shrink-0">
                    📿
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                      {applicant.name}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                      <MapPin className="w-3 h-3 text-devotional-saffron" />
                      <span>{applicant.city}, {applicant.state}</span>
                      <span>•</span>
                      <Award className="w-3 h-3 text-devotional-gold" />
                      <span>{applicant.experience} Exp</span>
                    </div>
                  </div>
                </div>

                {/* Education & Bio */}
                <div className="space-y-3 text-xs text-gray-600 dark:text-gray-300 border-t border-b border-orange-100/60 dark:border-gray-800 py-3 mb-4">
                  <div>
                    <strong className="text-gray-900 dark:text-white block font-semibold mb-0.5">Lineage & Credentials:</strong>
                    <p className="line-clamp-2">{applicant.education}</p>
                  </div>
                  <div>
                    <strong className="text-gray-900 dark:text-white block font-semibold mb-1">Specializations:</strong>
                    <div className="flex flex-wrap gap-1">
                      {applicant.specializations.map((spec, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-orange-100/70 dark:bg-gray-800 text-devotional-temple dark:text-orange-200 text-[11px]">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <strong className="text-gray-900 dark:text-white block font-semibold mb-0.5">About Bio:</strong>
                    <p className="line-clamp-2 italic text-gray-500 dark:text-gray-400">"{applicant.about}"</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleStatusChange(applicant.id, 'approved')}
                    disabled={applicant.status === 'approved'}
                    className="w-full px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(applicant.id, 'rejected')}
                    disabled={applicant.status === 'rejected'}
                    className="w-full px-3 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Reject
                  </button>
                </div>
                {applicant.status !== 'pending' && (
                  <button
                    onClick={() => handleStatusChange(applicant.id, 'pending')}
                    className="w-full px-2 py-1.5 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Reset to Under Review
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanditApproval;
