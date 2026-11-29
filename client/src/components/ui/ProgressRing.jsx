import { motion } from 'framer-motion';

export function ProgressRing({ percent = 0, size = 76, strokeWidth = 7, label, light = false }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className={light ? 'text-white/25' : 'text-blue-100 dark:text-slate-800'}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className={light ? 'text-white' : 'text-blue-600 dark:text-blue-400'}
        />
      </svg>
      <span className={`absolute text-xs font-bold ${light ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
        {label ?? `${clamped}%`}
      </span>
    </div>
  );
}
