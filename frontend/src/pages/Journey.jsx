import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, List, Plus, Compass, Calendar, MapPin } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import JourneyMap from '../components/sections/JourneyMap';
import useApi from '../hooks/useApi';
import { getJourneys } from '../services/journeyService';
import { resolveImage } from '../utils/imageMap';

/**
 * Journey – Full journey management page with adventure map and timeline views.
 */
export default function Journey() {
  const [view, setView] = useState('map');
  const { data: journeysData, loading, error } = useApi(getJourneys);
  const journeys = journeysData || [];

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section style={{ marginTop: '100px' }} className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50/80 to-cyan-50/60" />
        <div className="absolute top-10 right-10 w-[24rem] h-[24rem] bg-emerald-200/20 rounded-full blur-[100px]" />

        <div className="relative w-full text-center">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 tracking-tight">
                Your Adventure <span className="gradient-text">Trail</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                Track your journeys, unlock new destinations, and continue your adventure
              </p>
            </motion.div>

            {/* View Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200 shadow-sm mx-auto"
            >
              <button
                onClick={() => setView('map')}
                aria-pressed={view === 'map'}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  view === 'map'
                    ? 'bg-gradient-to-r from-primary to-blue-500 text-white shadow-md'
                    : 'text-slate-500 hover:text-dark'
                }`}
              >
                <Map size={16} /> Map View
              </button>
              <button
                onClick={() => setView('list')}
                aria-pressed={view === 'list'}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  view === 'list'
                    ? 'bg-gradient-to-r from-primary to-blue-500 text-white shadow-md'
                    : 'text-slate-500 hover:text-dark'
                }`}
              >
                <List size={16} /> Timeline
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Plan New Journey CTA */}
      <div className="w-full flex justify-center py-8 px-6">
        <motion.button
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-emerald-500 text-white font-semibold text-lg shadow-lg shadow-emerald-200/50"
        >
          <Plus size={22} />
          Plan New Journey
        </motion.button>
      </div>

      {/* Content */}
      {view === 'map' ? (
        <JourneyMap />
      ) : (
        <section className="w-full flex justify-center pb-24 px-6">
          <div className="w-full max-w-4xl">
            {loading && (
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="rounded-3xl bg-slate-100 animate-pulse h-40" />
                ))}
              </div>
            )}

            {error && (
              <div className="text-center py-16">
                <p className="text-5xl mb-4">😟</p>
                <h3 className="text-lg font-bold text-dark mb-2">Failed to load journeys</h3>
                <p className="text-slate-400 text-sm">{error}</p>
              </div>
            )}

            {!loading && !error && (
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

                {journeys.map((journey, index) => (
                  <motion.div
                    key={journey.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative flex gap-6 mb-8"
                  >
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-primary flex items-center justify-center text-lg font-bold text-primary">
                        {index + 1}
                      </div>
                    </div>

                    <motion.article
                      whileHover={{ y: -4 }}
                      className="flex-1 bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-40 aspect-video sm:aspect-auto overflow-hidden">
                          <img
                            src={resolveImage(journey.image)}
                            alt={journey.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 p-5 sm:p-6">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-bold text-dark tracking-tight">{journey.name}</h3>
                            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                              ✓ {journey.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-8 text-sm text-slate-400 mb-3">
                            <span className="flex items-center gap-1">
                              <MapPin size={14} /> {journey.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} /> {journey.date}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed">{journey.description}</p>
                        </div>
                      </div>
                    </motion.article>
                  </motion.div>
                ))}

                {/* Next journey (locked) */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="relative flex gap-6 mb-8"
                >
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-slate-100 shadow-lg border-2 border-slate-300 flex items-center justify-center text-lg">
                      🔒
                    </div>
                  </div>
                  <div className="flex-1 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 p-8 text-center">
                    <Compass size={32} className="mx-auto text-slate-300 mb-3" />
                    <h3 className="font-bold text-dark mb-1 tracking-tight">Your Next Adventure</h3>
                    <p className="text-sm text-slate-400">Where will your journey take you next?</p>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </section>
      )}
    </PageWrapper>
  );
}