import { memo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Plus, ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Badge from '../common/Badge';
import { resolveImage } from '../../utils/imageMap';
import useApi from '../../hooks/useApi';
import { getJourneys } from '../../services/journeyService';

/**
 * PreviousJourneys – Premium journey cards with image zoom hover,
 * responsive grid/carousel layout, and animated CTA.
 * Now fetches journey data from the backend API.
 */
function PreviousJourneys() {
  const { data: journeys, loading, error } = useApi(getJourneys);

  return (
    <section style={{ marginTop: '100px' }} className="py-32 lg:py-28">
      <div className="section-container">
        <SectionTitle
          title="Your Completed Adventures"
          subtitle="Every journey tells a story. Revisit your favorite memories or start a new adventure!"
        />

        {/* Add New Journey Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-14!"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(56, 189, 248, 0.4)',
                '0 0 0 15px rgba(56, 189, 248, 0)',
                '0 0 0 0 rgba(56, 189, 248, 0)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity },
            }}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-blue-500 text-white font-semibold text-lg shadow-lg shadow-sky-200/50"
          >
            <Plus size={22} />
            Add New Journey
          </motion.button>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-slate-100 animate-pulse h-80" />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">😟</p>
            <h3 className="text-lg font-bold text-dark mb-2">Failed to load journeys</h3>
            <p className="text-slate-400 text-sm">{error}</p>
          </div>
        )}

        {/* Journey Cards */}
        {!loading && !error && journeys && (
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-2 xl:grid-cols-4 sm:overflow-visible sm:pb-0">
            {journeys.map((journey, index) => (
              <motion.article
                key={journey.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group flex-shrink-0 w-[80vw] sm:w-auto snap-center bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 border border-slate-100"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={resolveImage(journey.image)}
                    alt={`${journey.name} — ${journey.location}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge status="completed" />
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-dark">
                      {journey.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-dark mb-2 tracking-tight">{journey.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {journey.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {journey.date}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mb-5 line-clamp-2 leading-relaxed">
                    {journey.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-sky-50 text-primary font-semibold text-sm hover:bg-sky-100 transition-colors"
                  >
                    View Journey
                    <ArrowRight size={16} />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(PreviousJourneys);
