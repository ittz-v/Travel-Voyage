import { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, X, MapPin, Edit3, Trash2, Calendar, Clock, Compass } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import useApi from '../../hooks/useApi';
import { getJourneyMap, getJourneys } from '../../services/journeyService';
import journeyMapBg from '../../assets/images/illustrations/journey-map-bg.png';
import { resolveImage } from '../../utils/imageMap';

const positions = [
  { x: 80, y: 280 },
  { x: 280, y: 180 },
  { x: 480, y: 300 },
  { x: 650, y: 160 },
  { x: 880, y: 250 },
];

/**
 * JourneyMap – Gamified SVG adventure map.
 * Dynamically renders user-created journeys as milestones.
 */
function JourneyMap({ onEdit, onDelete, onPlanNew }) {
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  
  // APIs
  const { data: milestones, loading } = useApi(getJourneyMap);
  const { data: journeysData } = useApi(getJourneys);
  const journeys = journeysData || [];

  const pathD = 'M 80,280 C 150,320 200,150 280,180 S 400,350 480,300 S 560,120 650,160 S 750,320 830,260 S 900,180 950,250';

  // Map user journeys to milestones dynamically
  const getMapItems = () => {
    if (journeys.length > 0) {
      return journeys.map((j, idx) => {
        const pos = positions[idx % positions.length];
        return {
          id: j.id,
          trip_number: idx + 1,
          name: j.name,
          status: j.status?.toLowerCase() === 'completed' ? 'completed' : 'active',
          stars: 3,
          x: pos.x,
          y: pos.y,
          journey: j
        };
      });
    }
    
    // Fallback to seeded milestones
    return (milestones || []).map((m, idx) => {
      const pos = positions[idx % positions.length];
      return {
        ...m,
        x: pos.x,
        y: pos.y
      };
    });
  };

  const mapItems = getMapItems();

  const getMatchingJourney = (milestone) => {
    if (!milestone) return null;
    if (milestone.journey) return milestone.journey;
    return journeys.find(
      j => j.name.toLowerCase() === milestone.name.toLowerCase() ||
           j.location.toLowerCase().includes(milestone.name.toLowerCase())
    );
  };

  const matchingJourney = getMatchingJourney(selectedMilestone);

  return (
    <section style={{ marginTop: '30px' }} className="py-12 lg:py-16">
      <div className="section-container">
        <SectionTitle
          title="Continue Your Journey"
          subtitle="Every trip is a milestone on your adventure trail. Keep exploring to unlock new destinations!"
        />

        {/* Loading State */}
        {loading && (
          <div className="rounded-3xl bg-slate-100 animate-pulse h-96" />
        )}

        {/* Map Container */}
        {!loading && mapItems && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden shadow-card border border-slate-100"
          >
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src={journeyMapBg}
                alt=""
                className="w-full h-full object-cover opacity-40"
                loading="lazy"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/80 via-sky-50/60 to-amber-50/80" />
            </div>

            {/* SVG Map */}
            <div className="relative overflow-x-auto">
              <svg
                viewBox="0 0 1000 450"
                className="w-full min-w-[600px] h-auto"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Adventure journey map showing completed and locked milestones"
              >
                {/* Winding adventure path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Progress-filled path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="url(#pathGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="750"
                  strokeDashoffset={journeys.length > 0 ? Math.max(0, 750 - (journeys.length * 150)) : 150}
                />

                {/* Gradient Defs */}
                <defs>
                  <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#FBBF24" />
                  </linearGradient>
                  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.1" />
                  </filter>
                </defs>

                {/* Milestone nodes */}
                {mapItems.map((milestone, index) => {
                  const isCompleted = milestone.status === 'completed';

                  return (
                    <motion.g
                      key={milestone.id}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15, type: 'spring', stiffness: 200 }}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedMilestone(milestone)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${milestone.name} — ${isCompleted ? 'Completed' : 'Active'}`}
                    >
                      {/* Glow ring */}
                      {isCompleted && (
                        <motion.circle
                          cx={milestone.x}
                          cy={milestone.y}
                          r="38"
                          fill="none"
                          stroke="#4ADE80"
                          strokeWidth="2"
                          opacity="0.3"
                          animate={{ r: [38, 42, 38], opacity: [0.3, 0.1, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Main circle */}
                      <circle
                        cx={milestone.x}
                        cy={milestone.y}
                        r="32"
                        fill={isCompleted ? 'white' : '#F1F5F9'}
                        stroke={isCompleted ? '#4ADE80' : '#38BDF8'}
                        strokeWidth="3"
                        filter="url(#shadow)"
                      />

                      {/* Inner status icon */}
                      {isCompleted ? (
                        <>
                          <circle cx={milestone.x} cy={milestone.y} r="26" fill="#ECFDF5" />
                          <text
                            x={milestone.x}
                            y={milestone.y + 1}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="text-sm font-bold"
                            fill="#22C55E"
                          >
                            ✓
                          </text>
                        </>
                      ) : (
                        <>
                          <circle cx={milestone.x} cy={milestone.y} r="26" fill="#F0F9FF" />
                          <text
                            x={milestone.x}
                            y={milestone.y + 1}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="text-sm font-bold"
                            fill="#38BDF8"
                          >
                            ✈️
                          </text>
                        </>
                      )}

                      {/* Trip Badge */}
                      <circle
                        cx={milestone.x + 22}
                        cy={milestone.y - 22}
                        r="12"
                        fill={isCompleted ? '#38BDF8' : '#38BDF8'}
                      />
                      <text
                        x={milestone.x + 22}
                        y={milestone.y - 21}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="white"
                        fontSize="10"
                        fontWeight="bold"
                      >
                        {milestone.trip_number || milestone.tripNumber}
                      </text>

                      {/* Label text */}
                      <text
                        x={milestone.x}
                        y={milestone.y + 50}
                        textAnchor="middle"
                        fill={isCompleted ? '#0F172A' : '#334155'}
                        fontSize="12"
                        fontWeight="700"
                      >
                        {milestone.name}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>
            </div>

            {/* Legend */}
            <div className="relative flex justify-center gap-8 py-4 bg-white/60 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center">
                  <Check size={10} className="text-white" />
                </div>
                Completed
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="text-sm">✈️</span>
                Active Journey
              </div>
            </div>
          </motion.div>
        )}

        {/* Milestone detail popup */}
        <AnimatePresence>
          {selectedMilestone && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 animate-fade"
                onClick={() => setSelectedMilestone(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl overflow-hidden w-[90vw] max-w-sm"
                role="dialog"
                aria-modal="true"
              >
                <div className="relative aspect-video bg-slate-100">
                  <img 
                    src={resolveImage(matchingJourney ? matchingJourney.image : 'goa.png')} 
                    alt={selectedMilestone.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <button
                    onClick={() => setSelectedMilestone(null)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-dark transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                  <div className="absolute bottom-3 left-4 text-white">
                    <span className="text-[10px] font-bold uppercase bg-white/20 px-2 py-0.5 rounded backdrop-blur-xs">
                      Milestone #{selectedMilestone.trip_number || selectedMilestone.tripNumber}
                    </span>
                    <h3 className="text-lg font-bold mt-1 leading-tight">{selectedMilestone.name}</h3>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {matchingJourney ? (
                    <>
                      <div className="flex gap-4 text-xs font-semibold text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} /> {matchingJourney.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {matchingJourney.duration || 'Flexible'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {matchingJourney.description || 'Enjoying a wonderful custom adventure!'}
                      </p>

                      <div className="flex gap-2 pt-2 border-t border-slate-100">
                        <Link
                          to={`/journey/${matchingJourney.id}`}
                          onClick={() => setSelectedMilestone(null)}
                          className="flex-1 py-2 bg-sky-50 text-sky-600 text-center font-bold text-xs rounded-xl hover:bg-sky-100 transition-colors"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => {
                            setSelectedMilestone(null);
                            onEdit(matchingJourney);
                          }}
                          className="p-2 border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 cursor-pointer"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedMilestone(null);
                            onDelete(matchingJourney.id);
                          }}
                          className="p-2 border border-red-200 text-red-500 rounded-xl hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-xs text-slate-500 leading-relaxed flex items-start gap-1.5">
                        <Compass size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                        Unlock this adventure milestone by planning your next journey.
                      </p>
                      
                      <button
                        onClick={() => {
                          setSelectedMilestone(null);
                          if (onPlanNew) onPlanNew();
                        }}
                        className="w-full py-2 bg-gradient-to-r from-secondary to-emerald-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
                      >
                        Plan Next Trip
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default memo(JourneyMap);
