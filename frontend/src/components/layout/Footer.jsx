import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plane, Heart, ExternalLink, MessageCircle, Camera,
  Play, Mail, MapPin, Send
} from 'lucide-react';

/**
 * Footer – Premium 5-column footer with brand, links, newsletter, and travel quote.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Journey', path: '/journey' },
    { name: 'Diary', path: '/diary' },
  ];

  const exploreLinks = [
    { name: 'Destinations', path: '/explore' },
    { name: 'Adventures', path: '/journey' },
    { name: 'Magazines', path: '/magazine' },
    { name: 'Travel Guides', path: '/explore' },
  ];

  const supportLinks = [
    { name: 'About Us', path: '/' },
    { name: 'Contact', path: '/' },
    { name: 'Privacy Policy', path: '/' },
    { name: 'Terms of Service', path: '/' },
  ];

  return (
    <footer className="footer overflow-hidden m-0 p-0" role="contentinfo">
      {/* Gradient border top */}
      <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

      <div className="bg-slate-900 text-white">
        {/* Main footer content */}
        <div className="section-container py-16 lg:py-20 p-10!">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
            {/* Brand – spans full width on mobile */}
            <div className="col-span-2 sm:col-span-2 lg:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-5" aria-label="VoyageQuest Home">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
                  <Plane size={20} className="text-white -rotate-45" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Voyage<span className="text-primary">Quest</span>
                </span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                Transform your travel dreams into unforgettable adventures.
                Every journey is a new quest waiting to be conquered.
              </p>
              {/* Social Icons */}
              <div className="flex gap-3">
                {[MessageCircle, Camera, Play, ExternalLink].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors"
                    aria-label={`Social link ${i + 1}`}
                  >
                    <Icon size={18} className="text-slate-400" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
                Explore
              </h3>
              <ul className="space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-secondary transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-secondary/40 group-hover:bg-secondary transition-colors" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
                Newsletter
              </h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Get travel inspiration delivered to your inbox.
              </p>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    aria-label="Email address for newsletter"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all w-40!"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-sky-500/20 h-10 w-10 p-2!"
                  aria-label="Subscribe to newsletter"
                >
                  <Send h-4 w-4 />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Quote & Copyright */}
        <div className="border-t border-white/5">
          <div className="section-container py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <p className="text-slate-500 text-sm flex items-center gap-2">
                <MapPin size={14} />
                "The world is a book, and those who do not travel read only one page." — St. Augustine
              </p>
              <p className="text-slate-500 text-sm flex items-center gap-1 w-100">
                Made with <Heart size={14} className="text-pink fill-pink" /> by VoyageQuest © {currentYear}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
