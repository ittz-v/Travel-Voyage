import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Wind, Droplets, Calendar, MapPin, AlertCircle } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';
import api from '../services/api';

export default function WeatherPage() {
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Restrict selectable dates to a 14-day range from today
  const getMinDate = () => new Date().toISOString().split('T')[0];
  const getMaxDate = () => {
    const max = new Date();
    max.setDate(max.getDate() + 14);
    return max.toISOString().split('T')[0];
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!destination.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/weather', {
        params: {
          destination,
          startDate,
          endDate
        }
      });
      if (res?.data) {
        setWeatherData(res.data);
      } else {
        setError('No weather data returned.');
      }
    } catch (err) {
      setError(err?.message || 'Failed to fetch weather forecast.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      {/* Hero Header */}
      <section style={{ marginTop: '100px' }} className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50/70 to-sky-50/50">
        <div className="relative section-container text-center mt-0! ml-auto! mr-auto!">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl font-black text-dark mb-4 tracking-tight">
              Weather <span className="gradient-text">Conditions</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
              Verify live conditions and multi-day forecasts for your target destination before you set off
            </p>
          </motion.div>
        </div>
      </section>

      {/* Query Panel */}
      <section className="section-container max-w-3xl py-12">
        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100"
        >
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Destination Input */}
              <div className="sm:col-span-1">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Destination *</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Bali, Paris"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Start Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="date"
                    min={getMinDate()}
                    max={getMaxDate()}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark bg-slate-50/50"
                  />
                </div>
              </div>

              {/* End Date */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">End Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="date"
                    min={startDate || getMinDate()}
                    max={getMaxDate()}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark bg-slate-50/50"
                  />
                </div>
              </div>
            </div>

            {/* Hint Alert */}
            <div className="flex items-start gap-2.5 bg-amber-50 text-amber-700 rounded-2xl p-4 border border-amber-100/50 text-xs">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Forecast Limit:</strong> For maximum precision, date selections are limited to a 14-day window from today.
              </p>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full cursor-pointer justify-center"
              icon={Search}
              loading={loading}
            >
              Get Conditions
            </Button>
          </form>
        </motion.div>
      </section>

      {/* Results */}
      <section className="section-container max-w-3xl pb-24">
        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center p-8 bg-red-50 text-red-500 rounded-3xl border border-red-100">
            <p className="text-sm font-semibold">{error}</p>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {weatherData && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Current Weather Card */}
              <div className="bg-gradient-to-br from-sky-400 to-blue-500 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-sky-300/20 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
                  <div>
                    <span className="text-xs uppercase font-bold text-sky-100 tracking-wider">Live Forecast</span>
                    <h2 className="text-3xl font-black mt-1">{weatherData.location}</h2>
                    <div className="flex items-baseline gap-2 mt-4">
                      <span className="text-6xl font-black">{weatherData.temperature}°C</span>
                      <span className="text-lg font-bold text-sky-100">{weatherData.condition}</span>
                    </div>
                  </div>
                  
                  <span className="text-8xl drop-shadow-md select-none">{weatherData.icon}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-white/90 text-sm font-semibold">
                  <div className="flex items-center gap-2">
                    <Droplets size={18} className="text-sky-200" />
                    <span>Humidity: {weatherData.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind size={18} className="text-sky-200" />
                    <span>Wind: {weatherData.wind_speed} km/h</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun size={18} className="text-sky-200" />
                    <span>UV Index: {weatherData.uv_index}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun size={18} className="text-sky-200" />
                    <span>Rain: {weatherData.rain_probability || 0}%</span>
                  </div>
                </div>
              </div>

              {/* 5-Day Outlook */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100">
                <h3 className="text-lg font-bold text-dark mb-6 tracking-tight">5-Day Outlook</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {weatherData.forecast?.map((day, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                      <span className="text-xs font-bold text-slate-400 uppercase">{day.day}</span>
                      <span className="text-3xl block my-3">{day.icon}</span>
                      <span className="block text-sm font-black text-dark">{day.high}°C</span>
                      <span className="block text-xs font-semibold text-slate-400">{day.low}°C</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageWrapper>
  );
}
