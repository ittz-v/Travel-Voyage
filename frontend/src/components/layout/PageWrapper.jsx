import { motion } from 'framer-motion';

/**
 * PageWrapper – Wraps each page with consistent layout and page transition animation.
 * Uses pt-24 (96px) to account for the taller navbar.
 */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function PageWrapper({ children, className = '' }) {
  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`min-h-screen pt-24 ${className}`}
      role="main"
    >
      {children}
    </motion.main>
  );
}
