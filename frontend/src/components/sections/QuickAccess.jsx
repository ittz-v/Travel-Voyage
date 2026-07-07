import { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { quickAccessItems } from '../../constants/mockData';

/**
 * QuickAccess descriptions mapped by title for richer feature cards.
 */
const descriptions = {
  'Destinations': 'Explore curated places worldwide',
  'Interactive Map': 'Track your adventure trail',
  'Weather': 'Real-time travel conditions',
  'Travel Diary': 'Capture your memories',
  'Magazines': 'Your journeys, beautifully told',
  'Local Events': 'Discover what\'s happening',
};

/**
 * QuickAccess – Responsive feature grid with gradient cards, icons, and descriptions.
 */
function QuickAccess() {
  return (
    <section style={{ marginTop: '100px' }} className="py-32 lg:py-28 bg-slate-50/80">
      <div className="section-container">
        <SectionTitle
          title="Quick Access"
          subtitle="Jump right into your favorite features"
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6">
          {quickAccessItems.map((item, index) => {
            const Icon = LucideIcons[item.icon] || LucideIcons.Sparkles;
            return (
              <Link key={item.id} to={item.link}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative group cursor-pointer h-full"
                >
                  <div className={`
                    relative overflow-hidden rounded-3xl p-6 sm:p-8 h-full
                    bg-gradient-to-br ${item.gradient}
                    shadow-lg hover:shadow-xl transition-all duration-300
                  `}>
                    {/* Decorative shapes */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
                    <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-white/10" />

                    {/* Icon */}
                    <motion.div
                      className="relative z-10 mb-4"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Icon size={24} className="text-white drop-shadow-sm" />
                      </div>
                    </motion.div>

                    {/* Title */}
                    <h3 className="relative z-10 text-base sm:text-lg font-bold text-white mb-1">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="relative z-10 text-white/70 text-sm mb-4 hidden sm:block">
                      {descriptions[item.title] || ''}
                    </p>

                    {/* Arrow */}
                    <div className="relative z-10 flex items-center gap-1 text-white/60 group-hover:text-white text-sm font-medium transition-colors">
                      <span className="hidden sm:inline">Explore</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(QuickAccess);
