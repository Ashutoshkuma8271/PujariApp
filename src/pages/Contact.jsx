import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle2 } from 'lucide-react';
import BackButton from '../components/common/BackButton';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success('Your message has been sent to the PanditJi spiritual care team!');
    }, 600);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Real-World Back Navigation */}
        <BackButton label="Back to Home" to="/" />

        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-devotional-saffron/10 text-devotional-sacred border border-devotional-saffron/20">
            <MessageSquare className="w-3.5 h-3.5" />
            24/7 Devotee & Purohit Support
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Contact <span className="text-gradient">PanditJi</span> Care
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Need help scheduling a customized ritual, customized samagri requests, or pandit onboarding inquiries? We are here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <div className="space-y-6">
            <div className="card-devotional p-6 space-y-6">
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                Spiritual Helpdesk
              </h3>

              <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-devotional-saffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Helpline (Toll-Free)</strong>
                    <span>+91 1800 234 5678</span>
                    <p className="text-xs text-gray-400 mt-0.5">Mon - Sun, 6:00 AM - 10:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-devotional-saffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Direct Email</strong>
                    <span>support@panditji.com</span>
                    <p className="text-xs text-gray-400 mt-0.5">Response within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-devotional-saffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 dark:text-white">Headquarters</strong>
                    <span>Vedic Center, Dashashwamedh Ghat Road, Varanasi, UP - 221001</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-800 border-amber-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🪔</span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Emergency Puja Support</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                    For urgent last-minute shraddh or emergency havan requests, call our priority dispatch line.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                    Message Received!
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                    Thank you for reaching out. An experienced spiritual coordinator will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                    }}
                    className="btn-secondary text-sm mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Send Us an Inquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input-field"
                        placeholder="Aditi Sharma"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                        placeholder="aditi@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input-field"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                        Subject / Topic
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="input-field"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Booking Help">Booking & Scheduling Help</option>
                        <option value="Custom Samagri">Custom Samagri / Puja Request</option>
                        <option value="Pandit Verification">Pandit Verification Support</option>
                        <option value="Feedback">Devotee Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows="4"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-field"
                      placeholder="Describe your ritual requirement, preferred date, or inquiry in detail..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary disabled:opacity-50 text-sm font-semibold py-3 shadow-warm"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> Send Message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
