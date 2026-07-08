import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, MapPin, Clock, Edit2, Trash2, 
  Sun, Compass, BookOpen, Image as ImageIcon, BarChart2, Map 
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import useApi from '../hooks/useApi';
import { getJourneyById, deleteJourney } from '../services/journeyService';
import { getDiaryEntries } from '../services/diaryService';
import api from '../services/api';
import { resolveImage } from '../utils/imageMap';
import { useToast } from '../context/ToastContext';

export default function JourneyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Fetch Journey Details
  const { data: journey, loading, error } = useApi(() => getJourneyById(id));

  // Fetch Diary Entries
  const { data: diaryEntriesData } = useApi(getDiaryEntries);
  const diaryEntries = (diaryEntriesData || []).filter(
    entry => entry.journey === journey?.name || entry.journeyId === journey?.id
  );

  // Fetch Weather dynamically when journey is loaded
  useEffect(() => {
    if (journey?.location) {
      setWeatherLoading(true);
      api.get(`/weather?destination=${encodeURIComponent(journey.location)}`)
        .then(res => {
          if (res?.data) setWeatherData(res.data);
        })
        .catch(err => console.error('Failed to load weather:', err))
        .finally(() => setWeatherLoading(false));
    }
  }, [journey]);

  if (loading) {
    return (
      <PageWrapper>
        <div className="section-container py-32 text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400 font-medium">Loading your journey details...</p>
        </div>
      </PageWrapper>
    );
  }

  if (error || !journey) {
    return (
      <PageWrapper>
        <div className="section-container py-32 text-center">
          <p className="text-6xl mb-4">😟</p>
          <h2 className="text-2xl font-bold text-dark mb-2">Journey Not Found</h2>
          <p className="text-slate-400 mb-6">{error || 'This journey does not exist.'}</p>
          <Link to="/journey" className="px-6 py-2.5 bg-primary text-white rounded-full font-semibold">
            Back to Journeys
          </Link>
        </div>
      </PageWrapper>
    );
  }

  // Calculate Duration details
  const getDurationDetails = () => {
    if (!journey.startDate || !journey.endDate) {
      return { days: 0, nights: 0, season: 'N/A' };
    }
    const start = new Date(journey.startDate);
    const end = new Date(journey.endDate);
    if (isNaN(start) || isNaN(end)) return { days: 0, nights: 0, season: 'N/A' };
    
    const diff = Math.abs(end - start);
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
    const nights = days > 1 ? days - 1 : 0;
    
    const month = start.getMonth();
    let season = 'Winter ❄️';
    if (month >= 2 && month <= 4) season = 'Spring 🌸';
    else if (month >= 5 && month <= 8) season = 'Summer/Monsoon ☀️';
    else if (month >= 9 && month <= 10) season = 'Autumn 🍂';
    
    return { days, nights, season };
  };

  const { days, nights, season } = getDurationDetails();

  const handleDeleteClick = async () => {
    if (!window.confirm('Are you sure you want to delete this journey?')) return;
    try {
      await deleteJourney(journey.id);
      showToast('Journey deleted successfully', 'success');
      navigate('/journey');
    } catch (err) {
      showToast(err?.message || 'Failed to delete journey', 'error');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'timeline', label: 'Stops', icon: MapPin },
    { id: 'diary', label: 'Diary', icon: BookOpen },
    { id: 'weather', label: 'Weather', icon: Sun },
    { id: 'stats', label: 'Statistics', icon: BarChart2 }
  ];

  return (
    <PageWrapper>
      {/* Top Bar Navigation */}
      <div className="section-container mt-28 mb-6 flex justify-between items-center">
        <Link to="/journey" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Journeys
        </Link>
        
        <div className="flex gap-2">
          <button 
            onClick={handleDeleteClick}
            className="p-2.5 rounded-full border border-red-200 text-red-500 hover:bg-red-50 transition-all cursor-pointer"
            title="Delete Journey"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <section className="section-container mb-10">
        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[21/9] sm:aspect-[3/1]">
          <img 
            src={resolveImage(journey.image)} 
            alt={journey.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold text-white/90 mb-2 inline-block">
                {journey.status}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">{journey.name}</h1>
              <p className="text-white/80 flex items-center gap-1.5 text-sm mt-1">
                <MapPin size={14} /> {journey.location}
              </p>
            </div>
            
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-3 text-white border border-white/10">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Calendar size={16} />
                <span>
                  {journey.startDate ? `${journey.startDate} – ${journey.endDate}` : journey.date}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="section-container mb-8">
        <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-hide gap-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 pb-4 font-bold text-sm border-b-2 transition-all cursor-pointer whitespace-nowrap
                  ${isActive 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'}
                `}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Tab Contents */}
      <section className="section-container pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 min-h-[300px]"
          >
            {/* 1. Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-dark mb-2">Trip Description</h3>
                  <p className="text-slate-500 leading-relaxed max-w-2xl">
                    {journey.description || 'No description provided for this adventure yet.'}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center">
                      <Clock size={20} />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Duration</span>
                      <span className="text-sm font-bold text-dark">{days > 0 ? `${days} Days, ${nights} Nights` : journey.duration || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                      <Sun size={20} />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Estimated Season</span>
                      <span className="text-sm font-bold text-dark">{season}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                      <Compass size={20} />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Status</span>
                      <span className="text-sm font-bold text-dark">{journey.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Timeline / Stops Tab */}
            {activeTab === 'timeline' && (
              <div className="space-y-8 relative">
                <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-slate-100" />
                
                {(!journey.stops || journey.stops.length === 0) ? (
                  <div className="text-center py-10 pl-8">
                    <p className="text-slate-400 font-medium">No destination stops added to this timeline yet.</p>
                  </div>
                ) : (
                  journey.stops.map((stop, idx) => (
                    <div key={stop.id} className="relative flex gap-6 pl-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm relative z-10 shadow-md">
                        {idx + 1}
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100 flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-dark">{stop.destination?.name || 'Destination Stop'}</h4>
                          <p className="text-xs text-slate-400">{stop.destination?.country}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-xs font-semibold text-sky-600">
                          {stop.destination?.category}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 3. Diary Tab */}
            {activeTab === 'diary' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-dark">Linked Diary Memories</h3>
                  <Link 
                    to="/diary"
                    state={{ prefilledJourney: journey.name }}
                    className="px-4 py-2 bg-pink-50 text-pink-500 rounded-full font-bold text-xs hover:bg-pink-100 transition-colors"
                  >
                    + Write Journal Memory
                  </Link>
                </div>

                {diaryEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-400 font-medium">No diary stories linked to this journey yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {diaryEntries.map(entry => (
                      <div key={entry.id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-dark">{entry.title}</h4>
                            <span className="text-xs text-slate-400">{entry.date}</span>
                          </div>
                          <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-4">{entry.description}</p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                          <span>📍 {entry.location}</span>
                          <span>Mood: {entry.mood}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. Weather Tab */}
            {activeTab === 'weather' && (
              <div>
                <h3 className="text-lg font-bold text-dark mb-6">Weather Outlook for {journey.location}</h3>
                
                {weatherLoading && (
                  <div className="text-center py-10 animate-pulse">
                    <div className="w-10 h-10 rounded-full bg-slate-100 mx-auto mb-2" />
                    <p className="text-slate-400 text-xs">Loading forecast details...</p>
                  </div>
                )}

                {!weatherLoading && !weatherData && (
                  <div className="text-center py-10">
                    <p className="text-slate-400 font-medium">Weather forecast details unavailable for this location.</p>
                  </div>
                )}

                {!weatherLoading && weatherData && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center p-6 bg-sky-50/50 rounded-2xl border border-sky-100">
                      <div className="flex items-center gap-4">
                        <span className="text-5xl">{weatherData.icon}</span>
                        <div>
                          <span className="block text-2xl font-black text-dark">{weatherData.temperature}°C</span>
                          <span className="text-sm font-semibold text-slate-500">{weatherData.condition}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4 sm:mt-0 text-sm font-semibold text-slate-600">
                        <span>💧 Humidity: {weatherData.humidity}%</span>
                        <span>💨 Wind: {weatherData.wind_speed} km/h</span>
                        <span>🌅 Sunrise: {weatherData.sunrise}</span>
                        <span>🌇 Sunset: {weatherData.sunset}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-dark mb-4">5-Day Outlook</h4>
                      <div className="grid grid-cols-5 gap-3">
                        {weatherData.forecast?.map((day, idx) => (
                          <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                            <span className="text-xs font-bold text-slate-400 uppercase">{day.day}</span>
                            <span className="text-3xl block my-2">{day.icon}</span>
                            <span className="block text-sm font-black text-dark">{day.high}°</span>
                            <span className="block text-xs font-semibold text-slate-400">{day.low}°</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5. Statistics Tab */}
            {activeTab === 'stats' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-dark mb-4">Adventure statistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="p-5 rounded-2xl bg-sky-50 border border-sky-100 text-center">
                    <span className="block text-3xl font-black text-primary mb-1">{days}</span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Days</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100 text-center">
                    <span className="block text-3xl font-black text-amber-600 mb-1">{nights}</span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Nights</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-purple-50 border border-purple-100 text-center">
                    <span className="block text-3xl font-black text-purple-600 mb-1">{diaryEntries.length}</span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Memories Written</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </PageWrapper>
  );
}
