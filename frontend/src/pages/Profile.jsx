import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Camera, Trophy, Globe, Settings,
  ChevronRight, Bell, Shield, Palette, LogOut, X
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { useCompanion } from '../context/CompanionContext';
import useApi from '../hooks/useApi';
import { getProfile, updateProfile } from '../services/profileService';
import { useToast } from '../context/ToastContext';
import { resolveCompanionImage } from '../utils/imageMap';

const avatars = [
  '/icons/avatar-1.svg',
  '/icons/avatar-2.svg',
  '/icons/avatar-3.svg',
  '/icons/avatar-4.svg'
];

export default function Profile() {
  const { selectedCompanion, setSelectedCompanion, companions } = useCompanion();
  
  const { data: userProfileData, loading, error, refetch } = useApi(getProfile);
  const { showToast } = useToast();

  const [localProfile, setLocalProfile] = useState(null);

  // Sync with API or fallback to localStorage
  useEffect(() => {
    if (userProfileData) {
      setLocalProfile(userProfileData);
    } else {
      try {
        const saved = localStorage.getItem('vq_fallback_profile');
        if (saved) {
          const parsed = JSON.parse(saved);
          setLocalProfile({
            name: parsed.name,
            avatar: parsed.avatar,
            companion: parsed.companionId || parsed.companion,
            stats: { countriesVisited: 0, tripsCompleted: 0, photosTaken: 0, badgesEarned: 0 },
            badges: []
          });
        }
      } catch (err) {
        console.error('Failed to load local profile fallback:', err);
      }
    }
  }, [userProfileData]);

  const currentProfile = localProfile || userProfileData || {
    name: 'Voyager',
    avatar: '🧑‍🚀',
    companion: 'explorer',
    stats: { countriesVisited: 0, tripsCompleted: 0, photosTaken: 0, badgesEarned: 0 },
    badges: []
  };

  const companion = companions.find(c => c.id === (currentProfile.companion || selectedCompanion)) || companions[0] || {
    id: 'explorer',
    name: 'Explorer',
    emoji: '🧭',
    bgGradient: 'from-sky-100 to-sky-200',
    description: 'Loves discovering hidden gems and off-the-beaten-path adventures'
  };

  // Profile Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    avatar: '🧑‍🚀',
    companion: 'explorer'
  });

  const handleOpenEditModal = () => {
    setFormData({
      name: currentProfile.name,
      avatar: currentProfile.avatar || '🧑‍🚀',
      companion: currentProfile.companion || selectedCompanion || 'explorer'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Name cannot be empty', 'error');
      return;
    }
    setSubmitLoading(true);
    try {
      await updateProfile(formData);
      // Synchronize the CompanionContext selected companion if modified
      if (formData.companion !== selectedCompanion) {
        await setSelectedCompanion(formData.companion);
      }
      showToast('Profile updated successfully! ✨', 'success');
      setIsModalOpen(false);
      refetch();
    } catch (err) {
      // Offline fallback: save to localStorage
      try {
        const fallback = {
          name: formData.name,
          avatar: formData.avatar,
          companionId: formData.companion,
          companion: companions.find(c => c.id === formData.companion) || companions[0]
        };
        localStorage.setItem('vq_fallback_profile', JSON.stringify(fallback));
        setSelectedCompanion(formData.companion);
        setLocalProfile({
          name: formData.name,
          avatar: formData.avatar,
          companion: formData.companion,
          stats: currentProfile.stats || { countriesVisited: 0, tripsCompleted: 0, photosTaken: 0, badgesEarned: 0 },
          badges: currentProfile.badges || []
        });
        showToast('Profile updated locally (offline mode) 🚀', 'success');
        setIsModalOpen(false);
      } catch (lsErr) {
        showToast(err?.message || 'Failed to update profile', 'error');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  const stats = [
    { icon: Globe, label: 'Countries', value: currentProfile.stats?.countriesVisited || currentProfile.stats?.countries_visited || 0, color: 'from-sky-400 to-blue-500' },
    { icon: MapPin, label: 'Trips', value: currentProfile.stats?.tripsCompleted || currentProfile.stats?.trips_completed || 0, color: 'from-emerald-400 to-green-500' },
    { icon: Camera, label: 'Photos', value: currentProfile.stats?.photosTaken || currentProfile.stats?.photos_taken || 0, color: 'from-pink-400 to-rose-500' },
    { icon: Trophy, label: 'Badges', value: currentProfile.stats?.badgesEarned || currentProfile.stats?.badges_earned || 0, color: 'from-amber-400 to-orange-500' },
  ];

  const settingsItems = [
    { icon: Bell, label: 'Notifications', desc: 'Manage your alerts' },
    { icon: Shield, label: 'Privacy', desc: 'Control your data' },
    { icon: Palette, label: 'Appearance', desc: 'Theme & display' },
    { icon: Settings, label: 'General', desc: 'App preferences' },
  ];

  return (
    <PageWrapper>
      {/* Profile Header */}
      <section style={{ marginTop: '100px' }} className="relative py-20 lg:py-24 overflow-hidden bg-slate-50/80">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block"
          >
            {/* Avatar - renders custom companion portrait with selected emoji badge */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-28 h-28 mx-auto mb-5 rounded-3xl overflow-hidden bg-slate-100 flex items-center justify-center shadow-xl border-4 border-white relative"
            >
              <img
                src={resolveCompanionImage(companion.id)}
                alt={companion.name}
                className="w-full h-full object-cover"
              />
              {currentProfile.avatar && (
                <div className="absolute bottom-1.5 right-1.5 bg-white rounded-full w-8 h-8 flex items-center justify-center text-lg shadow-sm border border-slate-100 overflow-hidden p-1">
                  {currentProfile.avatar.startsWith('/') ? (
                    <img src={currentProfile.avatar} alt="avatar icon" className="w-full h-full object-contain" />
                  ) : (
                    currentProfile.avatar
                  )}
                </div>
              )}
            </motion.div>

            <h1 className="text-3xl sm:text-4xl font-black text-dark mb-2 tracking-tight">{currentProfile.name}</h1>
            <p className="text-slate-500 mb-1 font-medium">{companion.name}</p>
            <p className="text-sm text-slate-400 max-w-sm mx-auto">{companion.description}</p>
            
            <button
              onClick={handleOpenEditModal}
              className="mt-5 px-5 py-2.5 rounded-full border border-sky-200 text-xs font-bold text-sky-600 bg-white/80 hover:bg-sky-100 transition-colors shadow-sm cursor-pointer"
            >
              ⚙️ Edit Profile
            </button>
          </motion.div>
        </div>
      </section>

      <div className="section-container max-w-4xl pb-24 mt-15!">
        {loading && !localProfile && (
          <div className="space-y-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 mb-14">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-slate-100 rounded-3xl p-6 h-32 animate-pulse" />
              ))}
            </div>
          </div>
        )}

        {error && !localProfile && (
          <div className="text-center py-16 bg-white rounded-3xl shadow-card border border-slate-100 p-8 mb-8">
            <p className="text-5xl mb-4">😟</p>
            <h3 className="text-lg font-bold text-dark mb-2">Failed to load profile details</h3>
            <p className="text-slate-400 text-sm mb-4">{error}</p>
            <button
              onClick={refetch}
              className="px-6 py-2 bg-primary text-white rounded-full font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {(localProfile || (!loading && !error)) && (
          <div className="space-y-12">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6 mb-14">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white rounded-3xl p-6 text-center shadow-card border border-slate-100 hover:shadow-hover transition-all duration-300"
                  >
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <span className="block text-2xl font-black text-dark mb-1">{stat.value}</span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Badges / Achievements */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100"
              >
                <h3 className="text-lg font-bold text-dark mb-6 tracking-tight">Achievements</h3>
                {(!currentProfile.badges || currentProfile.badges.length === 0) ? (
                  <div className="text-center py-10">
                    <Trophy size={40} className="mx-auto text-slate-200 mb-3" />
                    <p className="text-slate-400 text-sm font-medium">Plan trips and write stories to unlock badges!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-4">
                    {currentProfile.badges.map((badge) => (
                      <div key={badge.id} className="text-center">
                        <span className="text-4xl block mb-2">{badge.icon}</span>
                        <span className="text-xs font-semibold text-dark block">{badge.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Settings List */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100"
              >
                <h3 className="text-lg font-bold text-dark mb-6 tracking-tight">Settings</h3>
                <div className="divide-y divide-slate-100">
                  {settingsItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        className="w-full flex items-center justify-between py-4 text-left group hover:bg-slate-50/50 px-2 rounded-2xl transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:text-primary group-hover:bg-sky-50 transition-colors">
                            <Icon size={16} />
                          </div>
                          <div>
                            <span className="block text-sm font-semibold text-dark">{item.label}</span>
                            <span className="block text-[11px] text-slate-400">{item.desc}</span>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </button>
                    );
                  })}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 flex items-center justify-center gap-2 py-3.5 rounded-3xl bg-red-50 text-red-500 font-semibold hover:bg-red-100 transition-colors p-4! cursor-pointer"
                >
                  <LogOut size={18} />
                  Sign Out
                </motion.button>
              </motion.div>
            </div>
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl w-[90vw] max-w-md max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-dark tracking-tight">Edit Profile</h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Display Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-3">Choose Avatar</label>
                    <div className="grid grid-cols-5 gap-3">
                      {avatars.map((av, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, avatar: av })}
                          className={`
                            p-2.5 rounded-2xl border-2 transition-all cursor-pointer text-center h-14 w-14 flex items-center justify-center
                            ${formData.avatar === av 
                              ? 'border-primary bg-sky-50 shadow-md' 
                              : 'border-slate-100 hover:border-slate-300'}
                          `}
                        >
                          {av.startsWith('/') ? (
                            <img src={av} alt={`avatar ${idx + 1}`} className="w-8 h-8 object-contain" />
                          ) : (
                            <span className="text-2xl">{av}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Active Companion</label>
                    <select
                      value={formData.companion}
                      onChange={(e) => setFormData({ ...formData, companion: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary bg-white text-sm text-dark"
                    >
                      {companions.map((comp) => (
                        <option key={comp.id} value={comp.id}>{comp.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-5 py-3 rounded-full border border-slate-200 font-semibold text-sm hover:bg-slate-50 transition-colors text-dark"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitLoading}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-blue-500 text-white font-semibold text-sm hover:shadow-lg transition-all cursor-pointer"
                    >
                      {submitLoading ? 'Saving...' : 'Save Updates'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
