import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, MapPin, Calendar, X, Heart, ChevronRight } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import useApi from '../hooks/useApi';
import { getDiaryEntries } from '../services/diaryService';
import { resolveImage } from '../utils/imageMap';

/**
 * Diary – Travel diary page with notebook-style entry cards and detail view.
 */
export default function Diary() {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const { data: diaryEntriesData, loading, error } = useApi(getDiaryEntries);
  const diaryEntries = diaryEntriesData || [];

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section style={{ marginTop: '100px' }} className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50/80 to-orange-50/60" />
        <div className="absolute top-10 left-10 w-[20rem] h-[20rem] bg-pink-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-[24rem] h-[24rem] bg-amber-200/15 rounded-full blur-[100px]" />

        <div className="relative section-container text-center mt-0 mb-0 mr-auto! ml-auto!">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-pink-100 mb-8">
              <BookOpen size={16} className="text-pink" />
              <span className="text-sm font-medium text-slate-500 m-0! p-0!">Personal Travel Journal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 tracking-tight">
              My Travel <span className="gradient-text">Diary</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              Capture memories, preserve moments, and tell your travel stories
            </p>

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold text-lg shadow-lg shadow-pink-200/50"
            >
              <Plus size={22} />
              New Entry
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Diary Entries */}
      <section className="section-container max-w-4xl py-12 pb-24 mt-15!">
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
            <h3 className="text-lg font-bold text-dark mb-2">Failed to load diary entries</h3>
            <p className="text-slate-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-6">
            {diaryEntries.map((entry, index) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedEntry(entry)}
                className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 border border-slate-100 cursor-pointer m-10!"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 aspect-video sm:aspect-auto overflow-hidden flex-shrink-0">
                    <img
                      src={resolveImage(entry.image)}
                      alt={entry.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 p-5 sm:p-6 p-10!">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-2xl">{entry.mood}</span>
                          <span className="px-3 py-1 rounded-full bg-pink-50 text-xs font-semibold text-pink-600">
                            {entry.journey}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-dark tracking-tight">{entry.title}</h3>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        className="p-2 rounded-xl hover:bg-pink-50 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Save ${entry.title}`}
                      >
                        <Heart size={18} className="text-pink" />
                      </motion.button>
                    </div>

                    <div className="flex items-center gap-8 text-sm text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {entry.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {entry.date}
                      </span>
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {entry.preview}
                    </p>

                    <div className="flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-2 transition-all">
                      Read more <ChevronRight size={16} />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Entry Detail Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setSelectedEntry(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl overflow-hidden w-[90vw] max-w-lg max-h-[85vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label={`Diary entry: ${selectedEntry.title}`}
            >
              <div className="relative aspect-video">
                <img
                  src={resolveImage(selectedEntry.image)}
                  alt={selectedEntry.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                  aria-label="Close entry"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-5">
                  <span className="text-3xl mb-2 block">{selectedEntry.mood}</span>
                  <h2 className="text-xl font-bold text-white tracking-tight">{selectedEntry.title}</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-8 text-sm text-slate-400 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {selectedEntry.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {selectedEntry.date}
                  </span>
                </div>
                <p className="text-slate-500 leading-relaxed">
                  {selectedEntry.preview}
                </p>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <span className="px-3 py-1.5 rounded-full bg-pink-50 text-sm font-semibold text-pink-600">
                    📍 {selectedEntry.journey}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
