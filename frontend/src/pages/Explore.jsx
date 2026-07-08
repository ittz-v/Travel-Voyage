import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, MapPin, ArrowRight, X, Heart, Globe, Compass, Landmark } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import useApi from '../hooks/useApi';
import { getDestinations } from '../services/destinationService';
import { resolveImage } from '../utils/imageMap';
import { useToast } from '../context/ToastContext';
import axios from 'axios';

const categories = ['All', 'Beach', 'Mountain', 'Cultural', 'Adventure'];

// Indian Subcontinent Coordinates Bounding Box
const mapBounds = { minLat: 8.0, maxLat: 36.0, minLng: 68.0, maxLng: 97.0 };

const fallbackDestinations = [
  {
    id: 1,
    name: "Taj Mahal",
    country: "Agra, India",
    image: "paris.png",
    rating: 4.9,
    priceRange: "$$",
    category: "Cultural",
    description: "The ultimate symbol of love and one of the Seven Wonders of the World. A breathtaking white marble monument built by Emperor Shah Jahan in memory of Mumtaz Mahal.",
    highlights: ["White Marble", "Love Symbol", "Gardens", "Yamuna River"],
    lat: 27.1751,
    lng: 78.0421
  },
  {
    id: 2,
    name: "Hawa Mahal",
    country: "Jaipur, India",
    image: "bali.png",
    rating: 4.7,
    priceRange: "$",
    category: "Cultural",
    description: "Known as the Palace of Winds, featuring 953 windows (jharokhas) decorated with intricate latticework in pink sandstone.",
    highlights: ["Pink Sandstone", "Jharokhas", "Jaipur Bazaars", "Amer Fort"],
    lat: 26.9239,
    lng: 75.8267
  },
  {
    id: 3,
    name: "Palolem Beach",
    country: "Goa, India",
    image: "goa.png",
    rating: 4.6,
    priceRange: "$$",
    category: "Beach",
    description: "A scenic crescent-shaped beach in South Goa famous for its calm waters, beach shacks, dolphin boat tours, and silent parties.",
    highlights: ["Calm Waters", "Dolphins", "Beach Cabanas", "Silent Noise"],
    lat: 15.0100,
    lng: 74.0200
  },
  {
    id: 4,
    name: "Kerala Backwaters",
    country: "Kerala, India",
    image: "kerala.png",
    rating: 4.8,
    priceRange: "$$",
    category: "Beach",
    description: "A serene labyrinth of lakes, canals, and lagoons. Float past coconut trees on a traditional Kettuvallam houseboat.",
    highlights: ["Houseboats", "Ayurveda", "Canals", "Coconut Groves"],
    lat: 9.4981,
    lng: 76.3388
  },
  {
    id: 5,
    name: "Pangong Tso",
    country: "Ladakh, India",
    image: "ladakh.png",
    rating: 4.9,
    priceRange: "$$$",
    category: "Mountain",
    description: "A high-altitude saltwater lake at 4,225m. The crystal-clear water changes colors dynamically from azure to indigo and turquoise.",
    highlights: ["Color-changing Water", "Camping", "High Altitude", "Snow Peaks"],
    lat: 33.7595,
    lng: 78.6674
  },
  {
    id: 6,
    name: "Hampi Ruins",
    country: "Karnataka, India",
    image: "switzerland.png",
    rating: 4.8,
    priceRange: "$",
    category: "Cultural",
    description: "UNESCO World Heritage site containing the remnants of the grand Vijayanagara Empire, highlighted by the Virupaksha Temple and Stone Chariot.",
    highlights: ["Stone Chariot", "Temples", "Boulder Hills", "Tungabhadra River"],
    lat: 15.3350,
    lng: 76.4600
  },
  {
    id: 7,
    name: "Ajanta Caves",
    country: "Maharashtra, India",
    image: "maldives.png",
    rating: 4.7,
    priceRange: "$$",
    category: "Cultural",
    description: "Ancient rock-cut Buddhist temples featuring murals, paintings, and sculptures dating back to the 2nd century BCE.",
    highlights: ["Rock-cut Temples", "Frescoes", "Paintings", "Monastery Caves"],
    lat: 20.5519,
    lng: 75.7033
  },
  {
    id: 8,
    name: "Varanasi Ghats",
    country: "Uttar Pradesh, India",
    image: "japan.png",
    rating: 4.9,
    priceRange: "$",
    category: "Cultural",
    description: "One of the oldest continuously inhabited cities. Experience spiritual Ganges Aarti ceremonies along Dashashwamedh Ghat.",
    highlights: ["Ganges Aarti", "Boat Rides", "Dashashwamedh Ghat", "Sarnath"],
    lat: 25.3176,
    lng: 83.0062
  }
];

export default function Explore() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedDestination, setSelectedDestination] = useState(null);
  
  // Country API Details
  const [countryInfo, setCountryInfo] = useState(null);
  const [countryLoading, setCountryLoading] = useState(false);
  const { showToast } = useToast();

  // LocalStorage favorites
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('vq_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (id) => {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(fId => fId !== id);
      showToast('Removed from Bookmarks', 'success');
    } else {
      updated = [...favorites, id];
      showToast('Added to Bookmarks! 💖', 'success');
    }
    setFavorites(updated);
    localStorage.setItem('vq_favorites', JSON.stringify(updated));
  };

  // Centralized API Fetch
  const { data: destinationsData, loading, error, refetch } = useApi(
    getDestinations,
    { immediate: false }
  );

  // Debounce search query changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Hook filters to backend API query endpoints
  useEffect(() => {
    refetch({
      category: activeCategory === 'All' ? undefined : activeCategory,
      query: debouncedSearch || undefined
    });
  }, [activeCategory, debouncedSearch, refetch]);

  // Ensure only India places are displayed, fall back if database is empty/down
  const rawDestinations = destinationsData && destinationsData.length > 0 ? destinationsData : fallbackDestinations;
  const destinations = rawDestinations.filter(d => 
    d.country?.toLowerCase().includes('india') || d.name?.toLowerCase() === 'taj mahal' || d.name?.toLowerCase() === 'hawa mahal' || d.name?.toLowerCase() === 'hampi ruins' || d.name?.toLowerCase() === 'varanasi ghats'
  );

  // Sort destinations
  const sortedDestinations = [...destinations].sort((a, b) => {
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    if (sortBy === 'price') {
      const lenA = a.priceRange ? a.priceRange.length : 2;
      const lenB = b.priceRange ? b.priceRange.length : 2;
      return lenA - lenB;
    }
    return 0;
  });

  // Query RestCountries API when a destination country/state is selected
  useEffect(() => {
    if (selectedDestination) {
      setCountryLoading(true);
      setCountryInfo(null);
      
      // Fetch details for India
      axios.get(`https://restcountries.com/v3.1/name/india`)
        .then(res => {
          if (res?.data && res.data[0]) {
            const country = res.data[0];
            setCountryInfo({
              flag: country.flags?.svg || country.flags?.png,
              officialName: country.name?.official,
              capital: country.capital?.[0],
              population: country.population.toLocaleString(),
              region: country.region,
              subregion: country.subregion,
              languages: Object.values(country.languages || {}).join(', '),
              currencies: Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol})`).join(', ')
            });
          }
        })
        .catch(err => {
          console.warn('RestCountries API failed to load details:', err);
        })
        .finally(() => setCountryLoading(false));
    }
  }, [selectedDestination]);

  // Map projection coordinates: helper to project lat/lng onto the SVG container
  const getMapCoords = (lat, lng) => {
    const defaultLat = lat || 20;
    const defaultLng = lng || 78;
    
    const width = 100;
    const height = 100;
    
    // Project based on India bounds
    const x = ((defaultLng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * width;
    const y = (1 - (defaultLat - mapBounds.minLat) / (mapBounds.maxLat - mapBounds.minLat)) * height;
    
    return { 
      x: Math.max(10, Math.min(90, x)), 
      y: Math.max(10, Math.min(90, y)) 
    };
  };

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section style={{ marginTop: '100px' }} className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-50/60">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-50/60" />
        <div className="absolute top-10 right-10 w-[24rem] h-[24rem] bg-orange-200/20 rounded-full blur-[100px]" />

        <div className="relative section-container text-center mt-0! ml-auto! mr-auto!">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 tracking-tight justify-center">
              Incredible <span className="gradient-text">India</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed">
              Explore monuments, popular spots, and check out our interactive India travel map
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center w-full px-4"
          >
            <div className="relative w-full max-w-2xl flex gap-3">
              <div className="relative flex-1">
                <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search Monuments, Beaches, Cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search destinations"
                  className="w-full pl-14 pr-14 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200 text-dark placeholder-slate-400 focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(56,189,248,0.1)] transition-all text-lg"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-4 rounded-2xl bg-white/80 border border-slate-200 text-slate-600 focus:outline-none focus:border-primary text-sm font-semibold cursor-pointer"
              >
                <option value="default">Default Sort</option>
                <option value="rating">Sort by Popularity</option>
                <option value="price">Sort by Price</option>
              </select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="section-container mt-8 mb-10">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                inline-flex items-center justify-center h-10 px-5 rounded-full font-semibold text-xs leading-none whitespace-nowrap transition-all duration-300 cursor-pointer
                ${activeCategory === cat
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-200/50'
                  : 'bg-white text-slate-500 border border-slate-200 hover:border-orange-500 hover:text-orange-500'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive India Map & Destinations Grid */}
      <section className="section-container pb-24">
        {/* SVG Interactive Map */}
        <div className="bg-slate-900 rounded-3xl p-6 mb-12 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="absolute top-4 left-4 flex items-center gap-2 text-white/60 text-xs font-bold">
            <Compass size={14} className="animate-spin-slow" />
            <span>Interactive India Map Explorer</span>
          </div>

          <div className="relative aspect-[21/9] w-full bg-slate-950/80 rounded-2xl flex items-center justify-center border border-slate-800/50 mt-6">
            {/* India Outline Map Representation */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-20 stroke-orange-500 stroke-[0.5]" fill="none">
              {/* Stylized outline of India */}
              <path d="M50,10 L52,15 L56,12 L58,18 L55,22 L58,26 L62,24 L60,30 L64,32 L60,38 L65,40 L62,45 L58,48 L56,52 L54,58 L52,65 L50,72 L48,82 L49,90 L46,84 L44,78 L43,70 L42,62 L40,55 L38,48 L35,46 L32,48 L28,45 L32,40 L34,35 L38,32 L36,28 L32,26 L35,22 L38,20 L40,15 Z" />
              <circle cx="50" cy="50" r="1" />
            </svg>

            {/* Render Destination Markers */}
            {sortedDestinations.map(dest => {
              const { x, y } = getMapCoords(dest.lat, dest.lng);
              const isSelected = selectedDestination?.id === dest.id;
              return (
                <motion.button
                  key={dest.id}
                  onClick={() => setSelectedDestination(dest)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                  whileHover={{ scale: 1.2 }}
                >
                  <span className={`
                    absolute -top-1 -left-1 w-5 h-5 rounded-full animate-ping opacity-30
                    ${isSelected ? 'bg-orange-500' : 'bg-amber-400'}
                  `} />
                  <MapPin size={16} className={isSelected ? 'text-orange-500 fill-orange-500 animate-bounce' : 'text-amber-400 fill-amber-400/30'} />
                  
                  {/* Tooltip */}
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-5 px-2.5 py-1 bg-slate-800 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {dest.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedDestinations.map(dest => {
            const isFavorited = favorites.includes(dest.id);
            return (
              <motion.article
                key={dest.id}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedDestination(dest)}
                className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100 cursor-pointer"
              >
                <div className="relative aspect-[4/3] bg-slate-50">
                  <img 
                    src={resolveImage(dest.image)} 
                    alt={dest.name} 
                    className="w-full h-full object-cover"
                  />
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(dest.id);
                    }}
                    className="absolute top-3 right-3 p-2.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors cursor-pointer"
                  >
                    <Heart size={14} className={isFavorited ? 'text-rose-500 fill-rose-500' : 'text-slate-400'} />
                  </button>
                  
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-dark">
                    {dest.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-dark text-base tracking-tight">{dest.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-dark">{dest.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-400 flex items-center gap-1 mb-2">
                    <MapPin size={12} /> {dest.country}
                  </p>
                  
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Destination Details Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50"
              onClick={() => setSelectedDestination(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl w-[90vw] max-w-xl max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
            >
              <div className="relative aspect-video">
                <img 
                  src={resolveImage(selectedDestination.image)} 
                  alt={selectedDestination.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-6">
                  <h2 className="text-2xl font-bold text-white tracking-tight">{selectedDestination.name}</h2>
                  <p className="text-white/80 flex items-center gap-1 text-sm mt-1">
                    <MapPin size={14} /> {selectedDestination.country}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span>{selectedDestination.rating}</span>
                  </div>
                  <span className="text-amber-600 font-bold text-base">{selectedDestination.priceRange}</span>
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-xs font-semibold text-orange-600">
                    {selectedDestination.category}
                  </span>
                </div>

                <p className="text-slate-500 leading-relaxed text-sm">
                  {selectedDestination.description}
                </p>

                {/* Country API Stats */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-dark text-sm flex items-center gap-1.5 mb-3">
                    <Landmark size={16} className="text-orange-500" />
                    Incredible India Tourist Attraction Details
                  </h4>

                  {countryLoading && (
                    <div className="animate-pulse flex items-center gap-3 py-2">
                      <div className="w-8 h-8 rounded bg-slate-100" />
                      <div className="h-4 bg-slate-100 w-1/3 rounded" />
                    </div>
                  )}

                  {countryInfo && (
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
                      <div className="flex items-center gap-2">
                        {countryInfo.flag && <img src={countryInfo.flag} alt="flag" className="h-5 w-auto object-contain rounded" />}
                        <span>Official: {countryInfo.officialName}</span>
                      </div>
                      <div>🏛️ Capital: {countryInfo.capital}</div>
                      <div>👥 Population: {countryInfo.population}</div>
                      <div>🗣️ Languages: {countryInfo.languages}</div>
                      <div>💰 Currencies: {countryInfo.currencies}</div>
                      <div>🌍 Region: {countryInfo.region} ({countryInfo.subregion})</div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1 cursor-pointer justify-center"
                    icon={ArrowRight}
                    onClick={() => {
                      setSelectedDestination(null);
                      navigate('/journey', { state: { prefilledDestination: selectedDestination.name } });
                    }}
                  >
                    Start Planning
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
