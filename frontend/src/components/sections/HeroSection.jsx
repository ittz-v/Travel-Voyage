import { memo } from 'react';
import { motion } from 'framer-motion';
import { Plane, Compass, Camera, MapPin, CloudSun, Palmtree } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import heroImg from '../../assets/images/illustrations/hero.png';

/**
 * HeroSection – Full-viewport adventure hero with floating icons,
 * illustrated landscape, gradient background, and animated stats.
 */
const floatingIcons = [
  { Icon: Plane, color: '#38BDF8', size: 28, top: '15%', left: '8%', delay: 0, duration: 6 },
  { Icon: Compass, color: '#4ADE80', size: 24, top: '20%', right: '10%', delay: 1, duration: 7 },
  { Icon: Camera, color: '#FB7185', size: 22, top: '50%', left: '4%', delay: 0.5, duration: 5 },
  { Icon: MapPin, color: '#F59E0B', size: 26, top: '35%', right: '6%', delay: 1.5, duration: 8 },
  { Icon: CloudSun, color: '#38BDF8', size: 30, top: '8%', left: '30%', delay: 2, duration: 9 },
  { Icon: Palmtree, color: '#4ADE80', size: 26, top: '60%', right: '15%', delay: 0.8, duration: 6 },
];

const stats = [
  { value: '500+', label: 'Destinations' },
  { value: '10K+', label: 'Travelers' },
  { value: '4.9', label: 'Rating ⭐' },
];

function HeroSection() {
  return (
    <section style={{ marginTop: '100px' }} className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50/80 to-indigo-50/60" />

      {/* Decorative blurred circles */}
      <div className="absolute top-20 right-20 w-[28rem] h-[28rem] bg-sky-200/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-[32rem] h-[32rem] bg-emerald-200/15 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/3 w-[24rem] h-[24rem] bg-amber-200/10 rounded-full blur-[100px]" />

      {/* Floating travel icons */}
      {floatingIcons.map(({ Icon, color, size, delay, duration, ...pos }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block z-10 opacity-15"
          style={pos}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Icon size={size} color={color} />
        </motion.div>
      ))}

      <div className="relative z-10 section-container w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Adventure badge */}
            <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-sky-100 shadow-sm mb-8"
>
  <span
    className="relative flex h-4 w-4 !m-0 !p-0"
    style={{ margin: 0, padding: 10 }}
  >
    <span
      className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
      style={{
        marginTop: 0,
        marginRight: 20,
        marginBottom: 600,
        marginLeft: 20,
        padding: 10,
      }}
    />
    <span
      className="relative inline-flex h-4 w-4 rounded-full bg-emerald-400"
      style={{
        marginTop: 0,
        marginRight: 20,
        marginBottom: 600,
        marginLeft: 20,
        padding: 10,
      }}
    
    />
  </span>

  <span className="text-sm font-medium text-slate-600">
    ✨ Your next adventure starts here
  </span>
</motion.div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.08] mb-6 tracking-tight">
              <span className="text-dark">Adventure</span>
              <br />
              <span className="gradient-text">Awaits!</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
              Discover amazing destinations, create unforgettable memories,
              and begin your next adventure with VoyageQuest.
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start">
              <Link to="/journey">
                <Button variant="primary" size="lg" icon={Plane}>
                  Start Journey
                </Button>
              </Link>
              <Link to="/explore">
                <Button variant="outline" size="lg" icon={Compass}>
                  Explore Destinations
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-10 mt-14 justify-center lg:justify-start"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-dark tracking-tight">{stat.value}</div>
                  <div className="text-sm text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Hero illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl"
            >
              <img
                src={heroImg}
                alt="Adventure travel illustration showing a traveler exploring the world"
                className="w-full h-auto drop-shadow-2xl"
                loading="eager"
              />
            </motion.div>

            {/* Floating badges around the image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 right-0 sm:right-4 lg:-right-2 bg-white rounded-2xl shadow-lg shadow-slate-200/50 px-4 py-3 flex items-center gap-3"
            >
              <span className="text-2xl">🏔️</span>
              <div>
                <div className="text-xs font-bold text-dark">Mountain Trek</div>
                <div className="text-[11px] text-emerald-500 font-medium">Unlocked!</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-12 left-0 sm:left-4 lg:-left-2 bg-white rounded-2xl shadow-lg shadow-slate-200/50 px-4 py-3 flex items-center gap-3"
            >
              <span className="text-2xl">🎯</span>
              <div>
                <div className="text-xs font-bold text-dark">4 Quests Done</div>
                <div className="text-[11px] text-amber-500 font-medium">Keep going!</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,60 C360,100 720,20 1080,60 C1260,80 1380,50 1440,40 L1440,100 L0,100 Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  );
}

export default memo(HeroSection);
