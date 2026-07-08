import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, List, Plus, Compass, Calendar, MapPin, Edit2, Trash2, X } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import JourneyMap from '../components/sections/JourneyMap';
import useApi from '../hooks/useApi';
import { getJourneys, createJourney, updateJourney, deleteJourney } from '../services/journeyService';
import { resolveImage } from '../utils/imageMap';
import { useToast } from '../context/ToastContext';

const coverImages = [
  { value: 'bali.png', label: 'Bali Beach' },
  { value: 'ladakh.png', label: 'Ladakh Mountains' },
  { value: 'maldives.png', label: 'Maldives Lagoon' },
  { value: 'paris.png', label: 'Paris Cityscape' },
  { value: 'goa.png', label: 'Goa Coastal' },
  { value: 'japan.png', label: 'Japan Shrine' },
  { value: 'switzerland.png', label: 'Switzerland Alps' },
  { value: 'kerala.png', label: 'Kerala Backwaters' }
];

export default function Journey() {
  const location = useLocation();
  const [view, setView] = useState('map');
  const { data: journeysData, loading, error, refetch } = useApi(getJourneys);
  const journeys = journeysData || [];
  const { showToast } = useToast();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJourney, setEditingJourney] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    date: '',
    status: 'Planned',
    description: '',
    image: 'bali.png',
    startDate: '',
    endDate: '',
    duration: ''
  });

  // Handle start/end date changes and calculate duration and season
  const handleDateChange = (field, val) => {
    const updated = { ...formData, [field]: val };
    
    if (updated.startDate && updated.endDate) {
      const start = new Date(updated.startDate);
      const end = new Date(updated.endDate);
      if (!isNaN(start) && !isNaN(end)) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive
        const nights = diffDays > 1 ? diffDays - 1 : 0;
        
        // Auto set duration string
        updated.duration = `${diffDays} Days, ${nights} Nights`;
        
        // Auto format date string for display (e.g. "Jul 2025")
        const opt = { month: 'short', year: 'numeric' };
        updated.date = `${start.toLocaleDateString('en-US', opt)} – ${end.toLocaleDateString('en-US', opt)}`;
      }
    }
    setFormData(updated);
  };

  useEffect(() => {
    if (location.state?.prefilledDestination) {
      setEditingJourney(null);
      setFormData({
        name: `Journey to ${location.state.prefilledDestination}`,
        location: location.state.prefilledDestination,
        date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        status: 'Planned',
        description: `Excited to explore the beautiful sites of ${location.state.prefilledDestination}!`,
        image: 'bali.png',
        startDate: '',
        endDate: '',
        duration: ''
      });
      setIsModalOpen(true);
    } else if (location.state?.editJourneyId && journeys.length > 0) {
      const match = journeys.find(j => j.id === location.state.editJourneyId);
      if (match) {
        handleOpenEditModal(match);
      }
    }
  }, [location.state, journeys]);

  const handleOpenCreateModal = () => {
    setEditingJourney(null);
    setFormData({
      name: '',
      location: '',
      date: new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' }),
      status: 'Planned',
      description: '',
      image: 'bali.png',
      startDate: '',
      endDate: '',
      duration: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (journey) => {
    setEditingJourney(journey);
    setFormData({
      name: journey.name,
      location: journey.location,
      date: journey.date,
      status: journey.status,
      description: journey.description,
      image: journey.image,
      startDate: journey.startDate || journey.start_date || '',
      endDate: journey.endDate || journey.end_date || '',
      duration: journey.duration || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this journey?')) return;
    try {
      await deleteJourney(id);
      showToast('Journey deleted successfully', 'success');
      refetch();
    } catch (err) {
      showToast(err?.message || 'Failed to delete journey', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location || !formData.date) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    setSubmitLoading(true);
    try {
      if (editingJourney) {
        await updateJourney(editingJourney.id, formData);
        showToast('Journey updated successfully', 'success');
      } else {
        await createJourney(formData);
        showToast('New journey planned successfully! ✈️', 'success');
      }
      setIsModalOpen(false);
      refetch();
    } catch (err) {
      showToast(err?.message || 'Failed to save journey', 'error');
    } finally {
      setSubmitLoading(false);
    }
  };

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
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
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
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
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
      <div className="w-full flex justify-center py-8 px-6 p-10! m-10!">
        <motion.button
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleOpenCreateModal}
          className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-emerald-500 text-white font-semibold text-lg shadow-lg shadow-emerald-200/50 cursor-pointer"
        >
          <Plus size={22} />
          Plan New Journey
        </motion.button>
      </div>

      {/* Content */}
      {view === 'map' ? (
        <JourneyMap 
          onEdit={handleOpenEditModal} 
          onDelete={handleDelete} 
          onPlanNew={handleOpenCreateModal} 
        />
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
                <button
                  onClick={refetch}
                  className="mt-4 px-6 py-2.5 bg-primary text-white rounded-full font-semibold"
                >
                  Retry
                </button>
              </div>
            )}

            {!loading && !error && journeys.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white rounded-3xl shadow-card border border-slate-100 p-8"
              >
                <Compass size={48} className="mx-auto text-slate-300 mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2 tracking-tight">No Journeys Planned Yet</h3>
                <p className="text-slate-400 mb-6 font-medium">Begin your adventure by planning your first journey!</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpenCreateModal}
                  className="px-6 py-2.5 bg-gradient-to-r from-secondary to-emerald-500 text-white rounded-full font-semibold text-sm cursor-pointer"
                >
                  Plan First Adventure
                </motion.button>
              </motion.div>
            )}

            {!loading && !error && journeys.length > 0 && (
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
                        <div className="flex-1 p-5 sm:p-6 relative">
                          <div className="flex items-start justify-between mb-2 pr-20">
                            <h3 className="text-lg font-bold text-dark tracking-tight">{journey.name}</h3>
                             <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                               journey.status?.toLowerCase() === 'completed'
                                 ? 'bg-emerald-50 text-emerald-600'
                                 : journey.status?.toLowerCase() === 'ongoing'
                                   ? 'bg-amber-50 text-amber-600 animate-pulse'
                                   : 'bg-sky-50 text-sky-600'
                             }`}>
                               ✓ {journey.status}
                             </span>
                          </div>
                          
                          {/* Edit / Delete actions overlay */}
                          <div className="absolute top-5 right-5 flex items-center gap-2">
                            <button
                              onClick={() => handleOpenEditModal(journey)}
                              className="p-2 rounded-xl text-slate-400 hover:text-primary hover:bg-sky-50 transition-all cursor-pointer"
                              aria-label="Edit journey"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(journey.id)}
                              className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer"
                              aria-label="Delete journey"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="flex items-center gap-8 text-sm text-slate-400 mb-3">
                            <span className="flex items-center gap-1">
                              <MapPin size={14} /> {journey.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} /> {journey.date}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed mb-4">{journey.description}</p>
                          <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100">
                             <span className="text-xs font-semibold text-slate-400">
                               ⏱️ {journey.duration || 'Flexible duration'}
                             </span>
                             <Link
                               to={`/journey/${journey.id}`}
                               className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-sky-600 transition-colors"
                             >
                               View Journey Details →
                             </Link>
                           </div>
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

      {/* Plan/Edit Journey Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl w-[90vw] max-w-lg max-h-[90vh] overflow-y-auto p-5!"
              role="dialog"
              aria-modal="true"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 m-10!">
                  <h2 className="text-2xl font-bold text-dark tracking-tight">
                    {editingJourney ? 'Edit Journey' : 'Plan New Journey'}
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Trip Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Summer Escape in Bali"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark"
                    />
                  </div>

                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Location *</label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. Bali, Indonesia"
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Start Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.startDate}
                        onChange={(e) => handleDateChange('startDate', e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">End Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.endDate}
                        onChange={(e) => handleDateChange('endDate', e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary transition-all text-sm text-dark bg-white"
                      />
                    </div>
                  </div>

                  {formData.duration && (
                    <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-xs font-semibold text-sky-800 space-y-1">
                      <div>⏰ Trip Duration: {formData.duration}</div>
                      <div>
                        🌤️ Estimated Season: {
                          formData.startDate ? (() => {
                            const month = new Date(formData.startDate).getMonth();
                            if (month >= 2 && month <= 4) return 'Spring 🌸';
                            if (month >= 5 && month <= 8) return 'Summer/Monsoon ☀️';
                            if (month >= 9 && month <= 10) return 'Autumn 🍂';
                            return 'Winter ❄️';
                          })() : 'N/A'
                        }
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary bg-white text-sm text-dark"
                      >
                        <option value="Planned">Planned</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Cover Illustration</label>
                      <select
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary bg-white text-sm text-dark"
                      >
                        {coverImages.map((img) => (
                          <option key={img.value} value={img.value}>{img.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Description</label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Share a short note about this adventure..."
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-primary resize-none text-sm text-dark"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 p-4!">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-5 py-3 rounded-full border border-slate-200 font-semibold text-sm hover:bg-slate-50 transition-colors text-dark"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitLoading}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-blue-500 text-white font-semibold text-sm hover:shadow-lg transition-all cursor-pointer"
                    >
                      {submitLoading ? 'Saving...' : editingJourney ? 'Save Changes' : 'Plan Trip'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}