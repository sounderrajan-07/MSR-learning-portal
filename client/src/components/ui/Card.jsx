import { motion } from 'framer-motion';

export function Card({ children, className = '', hover = false, ...props }) {
  const Component = hover ? motion.div : 'div';
  const motionProps = hover
    ? { whileHover: { y: -4 }, transition: { duration: 0.2 } }
    : {};

  return (
    <Component
      className={`rounded-2xl bg-white border border-slate-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
