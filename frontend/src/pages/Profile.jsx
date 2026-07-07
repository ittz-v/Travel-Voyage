import { motion } from 'framer-motion';
import {
  MapPin, Camera, Trophy, Globe, Settings,
  ChevronRight, Bell, Shield, Palette, LogOut
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { useCompanion } from '../context/CompanionContext';
import { companions } from '../constants/mockData';
import useApi from '../hooks/useApi';
import { getProfile } from '../services/profileService';

/**
 * Profile – User profile page with companion avatar, travel stats,
 * badges/achievements grid, and settings section.
 */
export default function Profile() {
  const { selectedCompanion } = useCompanion();
  const companion = companions.find(c => c.id === selectedCompanion) || companions[0];

  const { data: userProfileData, loading, error } = useApi(getProfile);
  const userProfile = userProfileData || { name: 'Voyager', stats: { countriesVisited: 0, tripsCompleted: 0, photosTaken: 0, badgesEarned: 0 }, badges: [] };

  const stats = [
    { icon: Globe, label: 'Countries', value: userProfile.stats.countriesVisited, color: 'from-sky-400 to-blue-500' },
    { icon: MapPin, label: 'Trips', value: userProfile.stats.tripsCompleted, color: 'from-emerald-400 to-green-500' },
    { icon: Camera, label: 'Photos', value: userProfile.stats.photosTaken, color: 'from-pink-400 to-rose-500' },
    { icon: Trophy, label: 'Badges', value: userProfile.stats.badgesEarned, color: 'from-amber-400 to-orange-500' },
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
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50/80 to-indigo-50/60" />
        <div className="absolute top-0 right-0 w-[24rem] h-[24rem] bg-sky-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-emerald-200/15 rounded-full blur-[100px]" />

        <div className="relative section-container max-w-4xl text-center mt-25! ml-auto! mr-auto! mb-0!">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block"
          >
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className={`
                w-28 h-28 mx-auto mb-5 rounded-3xl
                bg-gradient-to-br ${companion.bgGradient}
                flex items-center justify-center text-5xl
                shadow-xl border-4 border-white
              `}
            >
              {companion.emoji}
            </motion.div>

            <h1 className="text-3xl sm:text-4xl font-black text-dark mb-2 tracking-tight">{userProfile.name}</h1>
            <p className="text-slate-500 mb-1 font-medium">{companion.name}</p>
            <p className="text-sm text-slate-400">{companion.description}</p>
          </motion.div>
        </div>
      </section>

      <div className="section-container max-w-4xl pb-24 mt-15!">
        {loading && (
          <div className="space-y-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 mb-14">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-slate-100 rounded-3xl p-6 h-32 animate-pulse" />
              ))}
            </div>
            <div className="bg-slate-100 rounded-3xl h-48 animate-pulse mb-14" />
            <div className="bg-slate-100 rounded-3xl h-64 animate-pulse" />
          </div>
        )}

        {error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">😟</p>
            <h3 className="text-lg font-bold text-dark mb-2">Failed to load profile</h3>
            <p className="text-slate-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 mb-14 m-4! p-6!"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -5, scale: 1.03 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="bg-white rounded-3xl p-6 shadow-card border border-slate-100 text-center p-6!"
                >
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon size={22} className="text-white" />
                  </div>
                  <div className="text-2xl font-bold text-dark tracking-tight">{stat.value}</div>
                  <div className="text-sm text-slate-400 mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Badges Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 flex items-center gap-2 tracking-tight">
                <Trophy size={24} className="text-amber-500 m-10!" />
                Achievements & Badges
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 m-10!">
                {userProfile.badges.map((badge, i) => (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={badge.unlocked ? { scale: 1.1, y: -5 } : {}}
                    className={`
                      relative rounded-3xl sm:p-5 text-center p-6!
                      transition-all duration-300
                      ${badge.unlocked
                        ? 'bg-white shadow-card border border-slate-100 cursor-pointer'
                        : 'bg-slate-50 border border-slate-200 opacity-40'
                      }
                    `}
                  >
                    <div className={`text-3xl mb-2  ${!badge.unlocked && 'grayscale'}`}>
                      {badge.emoji}
                    </div>
                    <div className={`text-xs font-semibold ${badge.unlocked ? 'text-dark' : 'text-slate-400'}`}>
                      {badge.name}
                    </div>
                    {!badge.unlocked && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-3xl ">
                        <span className="text-lg mt-4! mb-4! p-6!">🔒</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-8 flex items-center gap-2 tracking-tight m-15!">
                <Settings size={24} className="text-slate-400" />
                Settings
              </h2>
              <div className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden">
                {settingsItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-8 px-6 py-5 cursor-pointer p-4! hover:bg-slate-50 transition-colors ${
                      i !== settingsItems.length - 1 ? 'border-b border-slate-100' : ''
                    }`}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-slate-500" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-dark">{item.label}</div>
                      <div className="text-sm text-slate-400">{item.desc}</div>
                    </div>
                    <ChevronRight size={18} className="text-slate-300" />
                  </motion.div>
                ))}
              </div>

              {/* Logout */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full mt-6 flex items-center justify-center gap-2 py-3.5 rounded-3xl bg-red-50 text-red-500 font-semibold hover:bg-red-100 transition-colors p-4!"
              >
                <LogOut size={18} />
                Sign Out
              </motion.button>
            </motion.div>
          </>
        )}
      </div>
    </PageWrapper>
  );
}
