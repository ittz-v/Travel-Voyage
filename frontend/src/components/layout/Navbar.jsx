import { useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Bell,
  Coins,
  Menu,
  X,
  Home,
  Compass,
  Map,
  BookOpen,
  Newspaper,
  User,
} from "lucide-react";
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useCompanion } from '../../context/CompanionContext';
import { navLinks, companions } from '../../constants/mockData';

/**
 * Navbar – Premium sticky navigation with glassmorphism scroll effect,
 * animated mobile drawer, and adventure-themed branding.
 */
export default function Navbar() {
  const scrollPosition = useScrollPosition();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { selectedCompanion } = useCompanion();
  const isScrolled = scrollPosition > 50;

  const companion = companions.find(c => c.id === selectedCompanion);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const iconMap = {
    Home: Home,
    Explore: Compass,
    Journey: Map,
    Diary: BookOpen,
    Magazine: Newspaper,
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        aria-label="Main navigation"
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-out
          ${isScrolled
            ? 'bg-white/80 backdrop-blur-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05),0_8px_24px_-8px_rgba(0,0,0,0.06)] border-b border-white/40'
            : 'bg-transparent'
          }
        `}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="VoyageQuest Home">
              <motion.div
                whileHover={{ rotate: 15 }}
                className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg shadow-sky-200/50"
              >
                <Plane size={22} className="text-white -rotate-45" />
              </motion.div>
              <span className="text-xl font-bold text-dark hidden sm:block tracking-tight">
                Voyage<span className="text-primary">Quest</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 bg-slate-100/60 rounded-2xl p-1.5 backdrop-blur-sm">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                const NavIcon = iconMap[link.name];
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`
                      relative px-4 py-2 rounded-xl text-sm font-medium
                      transition-all duration-300 flex items-center gap-2
                      ${isActive
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-slate-500 hover:text-dark hover:bg-white/50'
                      }
                    `}
                  >
                    {NavIcon && <NavIcon size={15} />}
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Coins */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-50 border border-amber-200/60"
              >
                <Coins size={16} className="text-amber-500 h-6 w-6 ml-6!" />
                <span className="text-sm font-semibold text-amber-700">1,250</span>
              </motion.div>

              {/* Notifications */}
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  className="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-slate-100 transition-colors"
  aria-label="Notifications"
>
  <Bell
    size={22}
    style={{
      position: 'static',
      display: 'block',
      stroke: '#374151',
      strokeWidth: 2,
      fill: 'none',
      zIndex: 1,
    }}
  />
  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white z-10" />
</motion.button>

              {/* Profile */}
              <Link to="/profile" aria-label="Profile">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-100 to-sky-200 flex items-center justify-center text-xl border-2 border-white shadow-md cursor-pointer h-12! w-12! m-0 p-0"
                >
                  {companion?.emoji || '🧭'}
                </motion.div>
              </Link>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 rounded-xl hover:bg-slate-100/80"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              onClick={closeMobileMenu}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white/95 backdrop-blur-xl shadow-2xl z-50 md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <span className="text-lg font-bold text-dark tracking-tight">
                  Voyage<span className="text-primary">Quest</span>
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={closeMobileMenu}
                  className="p-2 rounded-xl hover:bg-gray-100"
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </motion.button>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-1 p-4">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.path;
                  const NavIcon = iconMap[link.name];
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <Link
                        to={link.path}
                        onClick={closeMobileMenu}
                        className={`
                          flex items-center gap-3 px-4 py-3.5 rounded-2xl font-medium
                          transition-all duration-200
                          ${isActive
                            ? 'bg-sky-50 text-primary'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-dark'
                          }
                        `}
                      >
                        {NavIcon && <NavIcon size={20} />}
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    to="/profile"
                    onClick={closeMobileMenu}
                    className={`
                      flex items-center gap-3 px-4 py-3.5 rounded-2xl font-medium
                      transition-all duration-200
                      ${location.pathname === '/profile'
                        ? 'bg-sky-50 text-primary'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-dark'
                      }
                    `}
                  >
                    <User size={20} />
                    Profile
                  </Link>
                </motion.div>
              </div>

              {/* Mobile Coins */}
              <div className="mx-4 mt-4 flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200/60 ">
                <Coins  className="text-amber-500 h-6! w-6! m-3! p-5!" />
                <span className="font-semibold text-amber-700">1,250 coins</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
