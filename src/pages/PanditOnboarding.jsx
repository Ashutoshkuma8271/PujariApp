import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../features/auth/authSlice';
import { submitPanditProfile } from '../services/authService';
import { pujaTypes } from '../data/mockData';

const PanditOnboarding = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, authorizationStatus } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    experience: '',
    about: '',
    specializations: [],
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.specializations.length === 0) {
      alert('Please select at least one specialization.');
      return;
    }
    setLoading(true);
    try {
      try {
        await submitPanditProfile(user.id, {
          experience: parseInt(formData.experience, 10),
          specializations: formData.specializations,
          about: formData.about,
        });
      } catch (error) {
        console.warn('Profile submit fallback:', error.message);
      }
      dispatch(updateProfile({
        panditExperience: parseInt(formData.experience, 10),
        panditSpecializations: formData.specializations,
        panditAbout: formData.about,
        authorizationStatus: 'pending',
      }));
      localStorage.setItem('authorizationStatus', 'pending');
      navigate('/pandit/dashboard');
    } catch (error) {
      alert(error.message || 'Failed to submit profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (authorizationStatus === 'approved' || authorizationStatus === 'pending') {
    navigate('/pandit/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📿</div>
          <h1 className="font-display text-4xl font-bold text-gradient mb-2">
            Complete Your Pandit Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Step 2 of 2 — After authentication, your profile must be reviewed and authorized before you appear in search results.
          </p>
        </div>

        <div className="card mb-6">
          <div className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold">✓</span>
                <span className="text-sm font-medium">Account Created</span>
              </div>
              <div className="flex-1 h-0.5 bg-devotional-saffron"></div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-devotional-saffron text-white flex items-center justify-center text-sm font-bold">2</span>
                <span className="text-sm font-medium">Profile & Authorization</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Years of Experience *
                </label>
                <input
                  id="experience"
                  type="number"
                  min="1"
                  max="50"
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="input-field"
                  placeholder="e.g. 10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Specializations * (select all that apply)
                </label>
                <div className="flex flex-wrap gap-2">
                  {specializationOptions.map((spec) => (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => handleToggleSpec(spec)}
                      className={`px-3 py-1.5 rounded-full text-sm border-2 transition-all ${
                        formData.specializations.includes(spec)
                          ? 'border-devotional-saffron bg-devotional-saffron bg-opacity-10 text-devotional-saffron'
                          : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="about" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  About You *
                </label>
                <textarea
                  id="about"
                  required
                  rows="4"
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  className="input-field"
                  placeholder="Describe your training, temple affiliations, and experience conducting pujas..."
                />
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 text-sm">
                <p className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">⏳ Authorization Required</p>
                <p className="text-yellow-700 dark:text-yellow-300">
                  After submitting, our team will verify your credentials. Once approved, your profile will appear in search results and you can start receiving bookings.
                </p>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary disabled:opacity-50">
                {loading ? 'Submitting...' : 'Submit for Authorization'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanditOnboarding;
