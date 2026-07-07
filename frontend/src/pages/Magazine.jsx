import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, Eye, Download, X, Calendar, Layers, Share2 } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import useApi from '../hooks/useApi';
import { getMagazines } from '../services/magazineService';
import { resolveImage } from '../utils/imageMap';

/**
 * Magazine – Travel magazine gallery with featured hero and responsive grid.
 */
export default function Magazine() {
  const [selectedMagazine, setSelectedMagazine] = useState(null);
  const { data: magazinesData, loading, error } = useApi(getMagazines);
  const magazines = magazinesData || [];
  const featured = magazines[0];

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section style={{ marginTop: '100px' }} className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50/80 to-fuchsia-50/60" />
        <div className="absolute top-10 right-10 w-[24rem] h-[24rem] bg-purple-200/20 rounded-full blur-[100px]" />

        <div className="relative section-container text-center mt-0! mb-0! mr-auto! ml-auto!">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-purple-100 mb-8 m-0! p-0!">
              <BookOpen size={16} className="text-purple-500 h-6 w-6 ml-8!" />
              <span className="text-sm font-medium text-slate-500">Auto-generated from your journeys</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 tracking-tight">
              Your Travel <span className="gradient-text">Magazines</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              Transform your travel memories into beautifully designed magazines
            </p>

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-400 to-violet-500 text-white font-semibold text-lg shadow-lg shadow-purple-200/50"
            >
              <Plus size={22} />
              Create Magazine
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Featured Magazine */}
      <section className="section-container py-12">
        {loading && (
          <div className="rounded-3xl bg-slate-100 animate-pulse h-64 w-full" />
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-4xl mb-2">😟</p>
            <h3 className="text-lg font-bold text-dark">Failed to load magazines</h3>
            <p className="text-slate-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-hover cursor-pointer group"
            onClick={() => setSelectedMagazine(featured)}
          >
            <div className="relative aspect-[21/9] sm:aspect-[3/1]">
              <img
                src={resolveImage(featured.coverImage)}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            </div>
            <div id= "Magazine-top"className="absolute bottom-0 left-0 p-6 sm:p-10">
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest mb-2 block">
                Featured Magazine
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mb-2 tracking-tight">{featured.title}</h2>
              <p className="text-white/80 mb-4 text-sm sm:text-base">{featured.subtitle}</p>
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-full bg-white text-dark font-semibold text-sm flex items-center gap-2"
                >
                  <Eye size={16} /> Read Now
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white font-semibold text-sm flex items-center gap-2"
                >
                  <Download size={16} /> Download
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* Magazine Grid */}
      <section className="section-container py-12 pb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-10 tracking-tight">All Magazines</h2>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-slate-100 animate-pulse h-80 w-full" />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {magazines.map((mag, index) => (
              <motion.article
                key={mag.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedMagazine(mag)}
                className="group cursor-pointer"
              >
                {/* Magazine Cover */}
                <div className="relative rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-500 mb-4">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={resolveImage(mag.coverImage)}
                      alt={mag.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Header */}
                    <div className="absolute top-0 left-0 right-0 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em]">
                          VoyageQuest
                        </span>
                        <span className="text-[10px] text-white/50 font-medium">{mag.date}</span>
                      </div>
                    </div>

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-xl font-bold text-white mb-0.5 tracking-tight">{mag.title}</h3>
                      <p className="text-sm text-white/70">{mag.subtitle}</p>
                    </div>

                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 rounded-full bg-white/90 backdrop-blur-sm text-dark"
                        aria-label="Preview magazine"
                      >
                        <Eye size={20} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 rounded-full bg-white/90 backdrop-blur-sm text-dark"
                        aria-label="Download magazine"
                      >
                        <Download size={20} />
                      </motion.button>
                    </div>
                  </div>

                  {/* Spine effect */}
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-white/30 via-white/10 to-transparent" />
                </div>

                {/* Meta below card */}
                <div className="flex items-center justify-between text-xs text-slate-500 pt-3 mt-3 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Layers size={12} /> {mag.pages} pages
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Calendar size={12} /> {mag.date}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Magazine Preview Modal */}
      <AnimatePresence>
        {selectedMagazine && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setSelectedMagazine(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 22 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl overflow-hidden w-[90vw] max-w-md p-6!"
              role="dialog"
              aria-modal="true"
              aria-label={`Magazine: ${selectedMagazine.title}`}
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={resolveImage(selectedMagazine.coverImage)}
                  alt={selectedMagazine.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setSelectedMagazine(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-5">
                  <span className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] mb-1 block">
                    VoyageQuest Magazine
                  </span>
                  <h2 className="text-2xl font-bold text-white tracking-tight">{selectedMagazine.title}</h2>
                  <p className="text-sm text-white/80">{selectedMagazine.subtitle}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-8 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Layers size={14} /> {selectedMagazine.pages} pages
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Calendar size={14} /> {selectedMagazine.date}
                    </span>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-purple-50 text-sm font-semibold text-purple-600 ">
                    {selectedMagazine.journey}
                  </span>
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-purple-400 to-violet-500 text-white font-semibold shadow-lg shadow-purple-200/50"
                  >
                    <Eye size={18} /> Preview
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-100 text-dark font-semibold hover:bg-slate-200 transition-colors"
                  >
                    <Download size={18} /> Download
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
