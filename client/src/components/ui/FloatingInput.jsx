import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

export function FloatingInput({
  label,
  type = 'text',
  value = '',
  onChange,
  error = '',
  valid = false,
  required = false,
  id,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === 'password';
  const actualType = isPassword && showPw ? 'text' : type;
  const raised = focused || String(value).length > 0;

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="relative">
        <input
          id={id}
          type={actualType}
          value={value}
          onChange={onChange}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=" "
          className={`peer w-full min-h-[48px] px-4 pt-5 pb-2 pr-10 rounded-2xl border bg-white/90 dark:bg-slate-800/90 text-sm text-slate-900 dark:text-white transition-all focus:outline-none ${
            error
              ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/30'
              : valid
              ? 'border-emerald-400 focus:ring-2 focus:ring-emerald-500/25'
              : 'border-slate-200 dark:border-slate-700 focus:border-blue-600 focus:ring-4 focus:ring-blue-500/15'
          }`}
          {...props}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            raised
              ? 'top-1.5 text-[11px] font-semibold text-blue-700 dark:text-blue-400'
              : 'top-3.5 text-sm text-slate-400'
          }`}
        >
          {label}
        </label>

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {valid && !error && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
          {error && <AlertCircle className="w-4 h-4 text-rose-500" />}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label="Toggle password visibility"
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-rose-600 pl-2"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
