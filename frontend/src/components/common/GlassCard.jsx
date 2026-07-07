/**
 * GlassCard – Reusable glassmorphism card container.
 */
export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div
      className={`
        bg-white/70 backdrop-blur-xl
        border border-white/30
        rounded-3xl
        shadow-[0_4px_25px_-5px_rgba(0,0,0,0.1)]
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
