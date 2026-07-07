
import { motion } from 'framer-motion';

/**
 * Button – Reusable button component with multiple variants and animations.
 * 
 * @param {string} variant - 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'
 * @param {string} size - 'sm' | 'md' | 'lg'
 */
const variants = {
  primary: 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-lg hover:shadow-xl',
  secondary: 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg hover:shadow-xl',
  accent: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg hover:shadow-xl',
  pink: 'bg-gradient-to-r from-pink-400 to-rose-500 text-white shadow-lg hover:shadow-xl',
  outline: 'bg-transparent border-2 border-sky-400 text-sky-500 hover:bg-sky-50',
  ghost: 'bg-transparent text-dark-light hover:bg-gray-100',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  icon: Icon,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold rounded-full
        transition-all duration-300
        cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />}
      {children}
    </motion.button>
  );
}
