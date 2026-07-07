import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, X, MapPin } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import useApi from '../../hooks/useApi';
import { getJourneyMap } from '../../services/journeyService';
import journeyMapBg from '../../assets/images/illustrations/journey-map-bg.png';

/**
 * JourneyMap – Gamified SVG adventure map with a winding path,
 * milestone nodes, and environmental decorations.
 * Now fetches milestones from the backend API.
 */
function JourneyMap() {
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const { data: milestones, loading } = useApi(getJourneyMap);

  const pathD = 'M 80,280 C 150,320 200,150 280,180 S 400,350 480,300 S 560,120 650,160 S 750,320 830,260 S 900,180 950,250';

  return (
    <section style={{ marginTop: '100px' }} className="py-32 lg:py-28">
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
        {!loading && milestones && (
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
                {/* Trees */}
                {[
                  { x: 40, y: 220, s: 0.8 },
                  { x: 120, y: 350, s: 0.6 },
                  { x: 220, y: 100, s: 0.9 },
                  { x: 350, y: 380, s: 0.7 },
                  { x: 520, y: 90, s: 0.8 },
                  { x: 620, y: 370, s: 0.6 },
                  { x: 750, y: 100, s: 0.9 },
                  { x: 880, y: 360, s: 0.7 },
                  { x: 960, y: 130, s: 0.5 },
                ].map((tree, i) => (
                  <g key={`tree-${i}`} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
                    <rect x="-3" y="0" width="6" height="15" rx="2" fill="#8B6F47" />
                    <circle cx="0" cy="-8" r="14" fill="#4ADE80" opacity="0.7" />
                    <circle cx="0" cy="-14" r="10" fill="#22C55E" opacity="0.6" />
                  </g>
                ))}

                {/* Mountains */}
                {[
                  { x: 170, y: 60, s: 1.2, color: '#94A3B8' },
                  { x: 430, y: 40, s: 1.5, color: '#CBD5E1' },
                  { x: 700, y: 50, s: 1.0, color: '#94A3B8' },
                ].map((mt, i) => (
                  <g key={`mt-${i}`} transform={`translate(${mt.x}, ${mt.y}) scale(${mt.s})`}>
                    <polygon points="0,-25 -30,20 30,20" fill={mt.color} opacity="0.4" />
                    <polygon points="0,-25 -8,-8 8,-8" fill="white" opacity="0.6" />
                  </g>
                ))}

                {/* Clouds */}
                {[
                  { x: 100, y: 30 },
                  { x: 550, y: 20 },
                  { x: 850, y: 35 },
                ].map((cloud, i) => (
                  <motion.g
                    key={`cloud-${i}`}
                    animate={{ x: [0, 15, 0] }}
                    transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <circle cx={cloud.x} cy={cloud.y} r="18" fill="white" opacity="0.6" />
                    <circle cx={cloud.x + 15} cy={cloud.y - 5} r="14" fill="white" opacity="0.5" />
                    <circle cx={cloud.x - 12} cy={cloud.y + 2} r="12" fill="white" opacity="0.5" />
                  </motion.g>
                ))}

                {/* Hot air balloon */}
                <motion.g
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ellipse cx="900" cy="70" rx="15" ry="18" fill="#FB7185" opacity="0.7" />
                  <line x1="900" y1="88" x2="900" y2="100" stroke="#94A3B8" strokeWidth="1" />
                  <rect x="895" y="100" width="10" height="7" rx="2" fill="#FBBF24" opacity="0.7" />
                </motion.g>

                {/* Small houses */}
                {[
                  { x: 310, y: 120 },
                  { x: 590, y: 380 },
                ].map((house, i) => (
                  <g key={`house-${i}`} transform={`translate(${house.x}, ${house.y})`}>
                    <rect x="-8" y="-5" width="16" height="12" rx="2" fill="#FBBF24" opacity="0.6" />
                    <polygon points="-10,-5 0,-15 10,-5" fill="#FB7185" opacity="0.5" />
                  </g>
                ))}

                {/* River */}
                <path
                  d="M 0,400 Q 200,370 400,400 Q 600,430 800,395 Q 900,380 1000,410"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="8"
                  opacity="0.2"
                  strokeLinecap="round"
                />

                {/* Bridge */}
                <g transform="translate(400, 395)">
                  <path d="M -20,0 Q 0,-15 20,0" fill="none" stroke="#8B6F47" strokeWidth="3" opacity="0.5" />
                  <line x1="-15" y1="0" x2="-15" y2="10" stroke="#8B6F47" strokeWidth="2" opacity="0.4" />
                  <line x1="15" y1="0" x2="15" y2="10" stroke="#8B6F47" strokeWidth="2" opacity="0.4" />
                </g>

                {/* The winding adventure path */}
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
                  strokeDashoffset="150"
                />

                {/* Gradient defs */}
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
                {milestones.map((milestone, index) => {
                  const positions = [
                    { x: 80, y: 280 },
                    { x: 280, y: 180 },
                    { x: 480, y: 300 },
                    { x: 650, y: 160 },
                    { x: 880, y: 250 },
                  ];
                  const pos = positions[index] || { x: 500, y: 250 };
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
                      aria-label={`${milestone.name} — ${isCompleted ? 'Completed' : 'Locked'}`}
                    >
                      {/* Glow ring for completed */}
                      {isCompleted && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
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
                        cx={pos.x}
                        cy={pos.y}
                        r="32"
                        fill={isCompleted ? 'white' : '#F1F5F9'}
                        stroke={isCompleted ? '#4ADE80' : '#CBD5E1'}
                        strokeWidth="3"
                        filter="url(#shadow)"
                      />

                      {/* Inner content */}
                      {isCompleted ? (
                        <>
                          <circle cx={pos.x} cy={pos.y} r="26" fill="#ECFDF5" />
                          <text
                            x={pos.x}
                            y={pos.y + 1}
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
                          <circle cx={pos.x} cy={pos.y} r="26" fill="#F8FAFC" />
                          <text
                            x={pos.x}
                            y={pos.y + 1}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="text-sm"
                            fill="#94A3B8"
                          >
                            🔒
                          </text>
                        </>
                      )}

                      {/* Trip number badge */}
                      <circle
                        cx={pos.x + 22}
                        cy={pos.y - 22}
                        r="12"
                        fill={isCompleted ? '#38BDF8' : '#CBD5E1'}
                      />
                      <text
                        x={pos.x + 22}
                        y={pos.y - 21}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="white"
                        fontSize="10"
                        fontWeight="bold"
                      >
                        {milestone.trip_number || milestone.tripNumber}
                      </text>

                      {/* Name label */}
                      <text
                        x={pos.x}
                        y={pos.y + 50}
                        textAnchor="middle"
                        fill={isCompleted ? '#0F172A' : '#94A3B8'}
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, Outfit, sans-serif"
                      >
                        {milestone.name}
                      </text>
                    </motion.g>
                  );
                })}

                {/* Flowers */}
                {[
                  { x: 160, y: 310, color: '#FB7185' },
                  { x: 370, y: 250, color: '#FBBF24' },
                  { x: 540, y: 200, color: '#A855F7' },
                  { x: 770, y: 300, color: '#FB7185' },
                ].map((flower, i) => (
                  <g key={`flower-${i}`} transform={`translate(${flower.x}, ${flower.y})`}>
                    <circle cx="0" cy="0" r="4" fill={flower.color} opacity="0.5" />
                    <circle cx="5" cy="-3" r="3" fill={flower.color} opacity="0.4" />
                    <circle cx="-4" cy="-4" r="3" fill={flower.color} opacity="0.4" />
                  </g>
                ))}

                {/* Treasure chest */}
                <g transform="translate(930, 310)">
                  <rect x="-10" y="-8" width="20" height="14" rx="3" fill="#FBBF24" opacity="0.6" />
                  <rect x="-10" y="-8" width="20" height="5" rx="2" fill="#F59E0B" opacity="0.7" />
                  <circle cx="0" cy="-2" r="3" fill="#D97706" opacity="0.5" />
                </g>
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
                <div className="w-4 h-4 rounded-full bg-slate-300 flex items-center justify-center">
                  <Lock size={8} className="text-white" />
                </div>
                Locked
              </div>
            </div>
          </motion.div>
        )}

        {/* Milestone detail modal */}
        <AnimatePresence>
          {selectedMilestone && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
                onClick={() => setSelectedMilestone(null)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-3xl shadow-2xl p-8 w-[90vw] max-w-sm"
                role="dialog"
                aria-modal="true"
                aria-label={`Milestone details: ${selectedMilestone.name}`}
              >
                <button
                  onClick={() => setSelectedMilestone(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
                  aria-label="Close milestone details"
                >
                  <X size={18} />
                </button>

                <div className="text-center">
                  <div className={`
                    w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center text-2xl
                    ${selectedMilestone.status === 'completed'
                      ? 'bg-emerald-50'
                      : 'bg-slate-100'
                    }
                  `}>
                    {selectedMilestone.status === 'completed' ? '✅' : '🔒'}
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-2 tracking-tight">{selectedMilestone.name}</h3>
                  <p className="text-sm text-slate-400 flex items-center justify-center gap-1 mb-4">
                    <MapPin size={14} /> Trip #{selectedMilestone.trip_number || selectedMilestone.tripNumber}
                  </p>
                  <span className={`
                    inline-block px-4 py-1.5 rounded-full text-sm font-semibold
                    ${selectedMilestone.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-slate-100 text-slate-500'
                    }
                  `}>
                    {selectedMilestone.status === 'completed' ? '✓ Completed' : '🔒 Locked'}
                  </span>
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
