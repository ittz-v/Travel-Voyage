import { motion } from 'framer-motion';

/**
 * SectionTitle – Consistent section headings with decorative accent and scroll animation.
 */
export default function SectionTitle({ title, subtitle, align = 'center', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-6 flex ${align === 'center' ? 'justify-center' : 'justify-start'} gap-1.5`}>
        <div className="h-1 w-8 rounded-full bg-primary" />
        <div className="h-1 w-8 rounded-full bg-secondary" />
        <div className="h-1 w-8 rounded-full bg-accent" />
      </div>
    </motion.div>
  );
}
