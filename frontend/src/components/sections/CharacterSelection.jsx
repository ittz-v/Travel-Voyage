import { memo } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import { useCompanion } from '../../context/CompanionContext';

import { resolveCompanionImage } from '../../utils/imageMap';

/**
 * CharacterSelection – Choose your travel companion with animated selection cards.
 * Now powered by backend API via CompanionContext.
 */
function CharacterSelection() {
  const { selectedCompanion, setSelectedCompanion, companions, companionsLoading } = useCompanion();

  if (companionsLoading) {
    return (
      <section style={{ marginTop: '100px' }} className="py-32 lg:py-28">
        <div className="section-container">
          <SectionTitle
            title="Choose Your Travel Companion"
            subtitle="Pick a travel personality that matches your style. Your companion will guide you through every adventure!"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-3xl p-5 sm:p-6 bg-slate-100 animate-pulse h-40" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ marginTop: '100px' }} className="py-32 lg:py-28">
      <div className="section-container">
        <SectionTitle
          title="Choose Your Travel Companion"
          subtitle="Pick a travel personality that matches your style. Your companion will guide you through every adventure!"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-6">
          {companions.map((companion, index) => {
            const isSelected = selectedCompanion === companion.id;
            return (
              <motion.button
                key={companion.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCompanion(companion.id)}
                aria-pressed={isSelected}
                aria-label={`Select ${companion.name} companion`}
                className={`
                  relative cursor-pointer rounded-3xl p-5 sm:p-6
                  transition-all duration-300 border-2 text-left
                  ${isSelected
                    ? 'bg-white border-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                    : 'bg-white/70 border-transparent shadow-card hover:shadow-hover'
                  }
                `}
              >
                {/* Selected checkmark */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10"
                  >
                    <Check  className="text-white" size={16} />
                  </motion.div>
                )}

                {/* Avatar */}
                <motion.div
                  className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 rounded-2xl overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-100"
                  animate={isSelected ? { rotate: [0, -5, 5, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={resolveCompanionImage(companion.id)}
                    alt={companion.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Name */}
                <h3 className={`
                  text-sm sm:text-base font-semibold text-center mb-1 m-0!
                  ${isSelected ? 'text-primary' : 'text-dark'}
                `}>
                  {companion.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-400 text-center leading-relaxed hidden sm:block m-0!">
                  {companion.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(CharacterSelection);
