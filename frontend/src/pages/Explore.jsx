import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Star, MapPin, ArrowRight, X, Heart } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import useApi from '../hooks/useApi';
import { getDestinations } from '../services/destinationService';
import { resolveImage } from '../utils/imageMap';

/**
 * Explore – Destination discovery page with search, category filters, and destination cards.
 */
const categories = ['All', 'Beach', 'Mountain', 'City', 'Cultural', 'Adventure'];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);

  const { data: destinationsData, loading, error } = useApi(getDestinations);
  const destinations = destinationsData || [];

  const filtered = destinations.filter((d) => {
    const matchesCategory = activeCategory === 'All' || d.category === activeCategory;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section style={{ marginTop: '100px' }} className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50/60" />
        <div className="absolute top-10 right-10 w-[24rem] h-[24rem] bg-sky-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-10 w-[20rem] h-[20rem] bg-emerald-200/15 rounded-full blur-[100px]" />

        <div className="relative section-container text-center mt-0! ml-auto! mr-auto!">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 tracking-tight justify-center ">
              Explore the <span className="gradient-text">World</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover breathtaking destinations and plan your next adventure
            </p>
          </motion.div>

          {/* Search bar */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2 }}
  className="flex justify-center w-full px-4"
>
  <div className="relative w-full max-w-2xl">
    <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    <input
      type="text"
      placeholder="Search destinations, countries..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      aria-label="Search destinations"
      className="w-full pl-14 pr-14 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200 text-dark placeholder-slate-400 focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(56,189,248,0.1)] transition-all text-lg"
    />
    <button
      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
      aria-label="Filter results"
    >
      <Filter size={18} />
    </button>
  </div>
</motion.div>
        </div>
      </section>

      {/* Category Filters */}
<section className="section-container mt-4 mb-14">
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="flex flex-wrap justify-center gap-3"
  >
    {categories.map((cat) => (
      <motion.button
        key={cat}
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setActiveCategory(cat)}
        className={`
          inline-flex items-center justify-center
          h-11 min-w-[90px] px-5
          rounded-full font-medium text-sm leading-none whitespace-nowrap
          transition-all duration-300
          ${activeCategory === cat
            ? 'bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-sky-200/50'
            : 'bg-white text-slate-500 border border-slate-200 hover:border-primary hover:text-primary'
          }
        `}
      >
        {cat}
      </motion.button>
    ))}
  </motion.div>
</section>

      {/* Destinations Grid */}
      <section className="section-container pb-24">
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-slate-100 animate-pulse h-80" />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">😟</p>
            <h3 className="text-lg font-bold text-dark mb-2">Failed to load destinations</h3>
            <p className="text-slate-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((dest, index) => (
                <motion.article
                  key={dest.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 border border-slate-100 cursor-pointer"
                  onClick={() => setSelectedDestination(dest)}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={resolveImage(dest.image)}
                      alt={`${dest.name}, ${dest.country}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute top-3 right-3 p-2.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Save ${dest.name} to favorites`}
                    >
                      <Heart size={16} className="text-pink" />
                    </motion.button>

                    <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-dark">
                      {dest.category}
                    </span>

                    <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-amber-600">
                      {dest.priceRange}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-dark tracking-tight">{dest.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-dark">{dest.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-slate-400 mb-3">
                      <MapPin size={14} />
                      {dest.country}
                    </div>

                    <p className="text-sm text-slate-500 mb-4 line-clamp-2 leading-relaxed">
                      {dest.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {dest.highlights.slice(0, 3).map((h) => (
                        <span key={h} className="px-2.5 py-1 rounded-lg bg-sky-50 text-xs font-medium text-sky-600">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && !error && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-bold text-dark mb-2 tracking-tight">No destinations found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </section>

      {/* Destination Detail Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setSelectedDestination(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl overflow-hidden w-[90vw] max-w-lg"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedDestination.name} details`}
            >
              <div className="relative aspect-video">
                <img
                  src={resolveImage(selectedDestination.image)}
                  alt={selectedDestination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-5">
                  <h2 className="text-2xl font-bold text-white tracking-tight">{selectedDestination.name}</h2>
                  <p className="text-white/80 flex items-center gap-1 text-sm mt-1">
                    <MapPin size={14} /> {selectedDestination.country}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-8 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="font-bold">{selectedDestination.rating}</span>
                  </div>
                  <span className="text-amber-600 font-bold">{selectedDestination.priceRange}</span>
                  <span className="px-3 py-1 rounded-full bg-sky-50 text-xs font-semibold text-sky-600">
                    {selectedDestination.category}
                  </span>
                </div>
                <p className="text-slate-500 mb-5 leading-relaxed">{selectedDestination.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedDestination.highlights.map((h) => (
                    <span key={h} className="px-3 py-1.5 rounded-xl bg-slate-100 text-sm font-medium text-dark">
                      {h}
                    </span>
                  ))}
                </div>
                <Button variant="primary" size="lg" className="w-full" icon={ArrowRight}>
                  Start Planning
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
