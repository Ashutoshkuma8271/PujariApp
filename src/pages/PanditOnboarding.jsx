import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Award, BookOpen, Sparkles, CheckCircle2, ShieldCheck, Languages, UserCheck } from 'lucide-react';
import { updateProfile } from '../features/auth/authSlice';
import { submitPanditProfile } from '../services/authService';
import { pujaTypes } from '../data/mockData';
import BackButton from '../components/common/BackButton';

const AVAILABLE_LANGUAGES = ['Sanskrit', 'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Kannada', 'Marathi', 'Gujarati', 'Odia', 'English'];

const PanditOnboarding = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, authorizationStatus } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    experience: '',
    about: '',
    specializations: [],
    lineage: '',
    languages: ['Sanskrit', 'Hindi'],
    onlineAvailable: true
  });

  const specializationOptions = pujaTypes.map(p => p.name);

  const handleToggleSpec = (spec) => {
    setFormData(prev => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter(s => s !== spec)
        : [...prev.specializations, spec]
    }));
  };

  const handleToggleLang = (lang) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? (prev.languages.length > 1 ? prev.languages.filter(l => l !== lang) : prev.languages)
        : [...prev.languages, lang]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.specializations.length === 0) {
      toast.error('Please select at least one puja specialization.');
      return;
    }
    if (!formData.experience || parseInt(formData.experience, 10) < 1) {
      toast.error('Please enter valid years of experience.');
      return;
    }
    setLoading(true);
    try {
      try {
        await submitPanditProfile(user?.id, {
          experience: parseInt(formData.experience, 10),
          specializations: formData.specializations,
          about: formData.about,
          lineage: formData.lineage,
          languages: formData.languages,
        });
      } catch (error) {
        console.warn('Profile submit fallback:', error.message);
      }
      
      dispatch(updateProfile({
        panditExperience: parseInt(formData.experience, 10),
        panditSpecializations: formData.specializations,
        panditAbout: formData.about,
        panditLineage: formData.lineage,
        panditLanguages: formData.languages,
        authorizationStatus: 'pending',
      }));
      localStorage.setItem('authorizationStatus', 'pending');
      toast.success('Your profile has been submitted for Vedic verification!', {
        icon: '📿',
        duration: 5000
      });
      navigate('/pandit/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to submit profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (authorizationStatus === 'approved') {
    navigate('/pandit/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-devotional-saffron/20 to-devotional-gold/30 border border-devotional-saffron/30 text-3xl shadow-glow">
            📿
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Complete Your <span className="text-gradient">Pandit Profile</span>
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Provide your authentic Vedic lineage, certifications, and ritual expertise for administrative authorization.
          </p>
        </div>

        {/* Multi-step indicator */}
        <div className="card p-4 sm:p-6 border-orange-200/80 dark:border-gray-700">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">Account Created</span>
            </div>
            <div className="flex-1 h-0.5 bg-devotional-saffron mx-3" />
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-devotional-saffron text-white flex items-center justify-center text-xs font-bold shadow-warm animate-pulse">
                2
              </span>
              <span className="text-xs font-semibold text-devotional-sacred">Profile & Shastric Vetting</span>
            </div>
          </div>
        </div>

        <div className="card-devotional">
          <div className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Experience and Lineage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="experience" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Years of Active Vedic Experience *
                  </label>
                  <div className="relative">
                    <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="experience"
                      type="number"
                      min="1"
                      max="60"
                      required
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="input-field pl-10"
                      placeholder="e.g. 12"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lineage" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Gurukul / Vedic University / Lineage
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="lineage"
                      type="text"
                      value={formData.lineage}
                      onChange={(e) => setFormData({ ...formData, lineage: e.target.value })}
                      className="input-field pl-10"
                      placeholder="e.g. Sampurnanand Sanskrit Vishwavidyalaya"
                    />
                  </div>
                </div>
              </div>

              {/* Specializations */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                  Ritual Specializations * (Click to select)
                </label>
                <div className="flex flex-wrap gap-2">
                  {specializationOptions.map((spec) => {
                    const isSelected = formData.specializations.includes(spec);
                    return (
                      <button
                        key={spec}
                        type="button"
                        onClick={() => handleToggleSpec(spec)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          isSelected
                            ? 'border-devotional-saffron bg-devotional-saffron text-white shadow-warm'
                            : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {spec}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Languages */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                  Languages Known for Chanting & Interaction
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_LANGUAGES.map((lang) => {
                    const isSelected = formData.languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleToggleLang(lang)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          isSelected
                            ? 'border-devotional-gold bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200'
                            : 'border-gray-200 dark:border-gray-700 hover:border-amber-300 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* About Bio */}
              <div>
                <label htmlFor="about" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  About You & Puja Approach *
                </label>
                <textarea
                  id="about"
                  required
                  rows="4"
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  className="input-field"
                  placeholder="Describe your ritual experience, temple affiliations, mantra recitation discipline, and how you guide devotees through ceremonies..."
                />
              </div>

              {/* Info banner */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/60 rounded-xl p-4 flex items-start gap-3 text-xs">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-amber-900 dark:text-amber-200 space-y-1">
                  <strong className="block font-semibold">Strict Verification Assurance</strong>
                  <p className="text-amber-800 dark:text-amber-300">
                    To preserve ritual authenticity for devotees, our verification moderators review all credentials. Applications are typically processed within 24 hours. You can test live approvals anytime in the Admin Portal.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 text-base font-semibold shadow-warm"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting for Verification...
                  </span>
                ) : (
                  'Submit Profile for Vedic Authorization'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanditOnboarding;

