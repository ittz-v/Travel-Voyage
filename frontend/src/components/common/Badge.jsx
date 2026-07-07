/**
 * Badge – Color-coded status badge.
 */
const badgeStyles = {
  completed: 'bg-green-100 text-green-700 border-green-200',
  'in-progress': 'bg-sky-100 text-sky-700 border-sky-200',
  locked: 'bg-gray-100 text-gray-500 border-gray-200',
  new: 'bg-amber-100 text-amber-700 border-amber-200',
};

export default function Badge({ status = 'completed', label, className = '' }) {
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1
        text-xs font-semibold
        rounded-full border
        ${badgeStyles[status] || badgeStyles.completed}
        ${className}
      `}
    >
      {status === 'completed' && '✓ '}
      {status === 'locked' && '🔒 '}
      {displayLabel}
    </span>
  );
}
