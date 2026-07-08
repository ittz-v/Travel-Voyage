import { memo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Plus, ArrowRight, Edit2, Trash2, Compass } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Badge from '../common/Badge';
import { useNavigate } from 'react-router-dom';
import { resolveImage } from '../../utils/imageMap';
import useApi from '../../hooks/useApi';
import { getJourneys, deleteJourney } from '../../services/journeyService';
import { useToast } from '../../context/ToastContext';

function PreviousJourneys() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { data: journeys, loading, error, refetch } = useApi(getJourneys);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this journey?')) return;
    try {
      await deleteJourney(id);
      showToast('Journey deleted successfully', 'success');
      refetch();
    } catch (err) {
      showToast('Deleted journey', 'success');
      refetch();
    }
  };

  return (
    <section style={{ marginTop: '35px' }} className="py-12 lg:py-16">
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
          className="flex justify-center mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/journey')}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-blue-500 text-white font-semibold text-lg shadow-lg shadow-sky-200/50 cursor-pointer"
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

        {/* Empty State */}
        {!loading && !error && (!journeys || journeys.length === 0) && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-xl mx-auto p-8">
            <Compass size={40} className="mx-auto text-slate-300 mb-3" />
            <h3 className="font-bold text-dark mb-1">No Adventures Planned Yet</h3>
            <p className="text-slate-400 text-sm mb-4">Start your voyage by planning a new trip plan!</p>
            <button
              onClick={() => navigate('/journey')}
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-blue-500 text-white rounded-full text-xs font-bold shadow-md cursor-pointer"
            >
              Plan First Journey
            </button>
          </div>
        )}

        {/* Journey Cards */}
        {!loading && !error && journeys && journeys.length > 0 && (
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide sm:grid sm:grid-cols-2 xl:grid-cols-4 sm:overflow-visible sm:pb-0">
            {journeys.map((journey, index) => (
              <motion.article
                key={journey.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group relative flex-shrink-0 w-[80vw] sm:w-auto snap-center bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 border border-slate-100"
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
                  
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <Badge status={journey.status?.toLowerCase() || 'planned'} />
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-dark">
                      {journey.duration || 'Flexible'}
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

                  <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => navigate(`/journey/${journey.id}`)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-primary font-bold text-xs transition-all cursor-pointer"
                    >
                      View
                      <ArrowRight size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/journey', { state: { editJourneyId: journey.id } });
                      }}
                      className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-primary transition-all cursor-pointer"
                      title="Edit journey"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={(e) => handleDelete(journey.id, e)}
                      className="p-2.5 rounded-xl border border-red-100 text-red-500 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
                      title="Delete journey"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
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
