import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Compass, Star, Navigation } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';

// Mock Events dataset containing coords for distance calculations
const globalEvents = [
  {
    id: 1,
    title: 'Sunburn Music Festival',
    category: 'Concert',
    location: 'Goa, India',
    date: 'Dec 27 – Dec 30, 2026',
    image: 'goa.png',
    lat: 15.5414,
    lng: 73.7630,
    description: 'Asia\'s biggest electronic dance music festival along the sandy shores of Vagator.'
  },
  {
    id: 2,
    title: 'Bali Arts & Cultural Festival',
    category: 'Culture',
    location: 'Denpasar, Bali',
    date: 'Jun 13 – Jul 11, 2026',
    image: 'bali.png',
    lat: -8.6705,
    lng: 115.2126,
    description: 'A month-long extravaganza celebrating Balinese traditional dances, music, and handicrafts.'
  },
  {
    id: 3,
    title: 'Himalayan Mountain Expedition',
    category: 'Travel Activities',
    location: 'Leh, Ladakh',
    date: 'Aug 05 – Aug 15, 2026',
    image: 'ladakh.png',
    lat: 34.1526,
    lng: 77.5770,
    description: 'High-altitude trekking expedition through the scenic mountain passes of Ladakh.'
  },
  {
    id: 4,
    title: 'Paris Summer Food & Wine Festival',
    category: 'Food Events',
    location: 'Paris, France',
    date: 'Jul 10 – Jul 14, 2026',
    image: 'paris.png',
    lat: 48.8566,
    lng: 2.3522,
    description: 'Indulge in artisanal cheeses, pastries, and fine wines under the Eiffel Tower.'
  },
  {
    id: 5,
    title: 'Swiss Alps Winter Skiing Championship',
    category: 'Sports',
    location: 'Zermatt, Switzerland',
    date: 'Jan 20 – Jan 26, 2027',
    image: 'switzerland.png',
    lat: 46.0207,
    lng: 7.7491,
    description: 'Championship skiing and alpine snowboard tournaments on Zermatt\'s snowy slopes.'
  },
  {
    id: 6,
    title: 'Tokyo Cherry Blossom Parade',
    category: 'Festivals',
    location: 'Tokyo, Japan',
    date: 'Mar 25 – Apr 05, 2027',
    image: 'japan.png',
    lat: 35.6762,
    lng: 139.6503,
    description: 'Beautiful traditional parade and flower-viewing (Hanami) gatherings in Tokyo parks.'
  }
];

export default function EventsPage() {
  const [userCoords, setUserCoords] = useState(null);
  const [events, setEvents] = useState(globalEvents);
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState('unknown'); // 'unknown', 'granted', 'denied'

  // Calculate distance between two coordinates using Haversine formula
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distance in km
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser', 'error');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({ lat: latitude, lng: longitude });
        setLocationStatus('granted');
        setLocating(false);

        // Sort events by proximity
        const sorted = [...globalEvents].map(event => {
          const dist = getDistance(latitude, longitude, event.lat, event.lng);
          return { ...event, distance: Math.round(dist) };
        }).sort((a, b) => a.distance - b.distance);
        
        setEvents(sorted);
      },
      (error) => {
        console.warn('Geolocation permission denied:', error);
        setLocationStatus('denied');
        setLocating(false);
        // Keep default sort
        setEvents(globalEvents);
      }
    );
  };

  // Trigger geolocating on load
  useEffect(() => {
    requestLocation();
  }, []);

  return (
    <PageWrapper>
      {/* Hero Header */}
      <section style={{ marginTop: '100px' }} className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50/70 to-indigo-50/50">
        <div className="relative section-container text-center mt-0! ml-auto! mr-auto!">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl font-black text-dark mb-4 tracking-tight">
              Local <span className="gradient-text">Events</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed mb-8">
              Discover festivals, concerts, food trials, and sporting events happening near you or around the globe
            </p>
            
            <div className="flex justify-center">
              <button
                onClick={requestLocation}
                disabled={locating}
                className={`
                  inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm shadow-md transition-all cursor-pointer
                  ${locationStatus === 'granted' 
                    ? 'bg-emerald-500 text-white shadow-emerald-200/50' 
                    : 'bg-white text-dark hover:bg-slate-50 border border-slate-200'}
                `}
              >
                <Navigation size={16} className={locating ? 'animate-spin' : ''} />
                {locating 
                  ? 'Locating...' 
                  : locationStatus === 'granted' 
                    ? 'Location Connected' 
                    : 'Use My Location'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Listing */}
      <section className="section-container pb-24 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-dark tracking-tight">
            {locationStatus === 'granted' ? 'Events Near You' : 'Trending Global Travel Events'}
          </h2>
          {locationStatus === 'granted' && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
              GPS Enabled
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover border border-slate-100 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] bg-slate-100">
                <img 
                  src={`/src/assets/images/destinations/${event.image}`} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // fallback to placeholder gradient if assets aren't aligned
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/95 text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">
                  {event.category}
                </span>
                
                {event.distance && (
                  <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow-sm">
                    {event.distance} km away
                  </span>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-dark mb-2 tracking-tight line-clamp-1">{event.title}</h3>
                
                <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {event.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {event.date}
                  </span>
                </div>

                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                  {event.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
