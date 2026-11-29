import { useEffect, useMemo, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const lottieFiles = import.meta.glob('../../assets/lottie/*.json');

function SvgFallback({ name, className = '' }) {
  if (name === 'streak-fire') {
    return (
      <motion.svg
        viewBox="0 0 120 120"
        className={className}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="50" fill="#FEF3C7" opacity="0.6" />
        <path d="M62 20C62 20 86 42 82 67C79 84 67 94 58 94C45 94 36 82 38 65C40 50 51 42 53 31C56 40 62 42 62 20Z" fill="#F59E0B" />
        <path d="M60 54C60 54 71 65 67 77C65 83 58 86 54 82C49 78 49 69 60 54Z" fill="#FEF08A" />
      </motion.svg>
    );
  }

  if (name === 'success-check') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="#DCFCE7" />
        <motion.path
          d="M42 61 L55 74 L80 47"
          fill="none"
          stroke="#059669"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45 }}
        />
      </svg>
    );
  }

  if (name === '404') {
    return (
      <svg viewBox="0 0 220 140" className={className} aria-hidden="true">
        <rect x="20" y="20" width="180" height="100" rx="20" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        <text x="110" y="78" textAnchor="middle" fontSize="42" fontWeight="800" fill="#2563EB">404</text>
        <text x="110" y="102" textAnchor="middle" fontSize="12" fill="#64748B">Route Not Found</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <circle cx="120" cy="100" r="78" fill="#EFF6FF" />
      <rect x="48" y="48" width="144" height="96" rx="16" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
      <rect x="48" y="48" width="144" height="22" rx="16" fill="#2563EB" />
      <rect x="64" y="84" width="76" height="8" rx="4" fill="#2563EB" opacity="0.8" />
      <rect x="64" y="100" width="110" height="7" rx="3.5" fill="#93C5FD" />
      <rect x="64" y="115" width="88" height="7" rx="3.5" fill="#CBD5E1" />
    </svg>
  );
}

export function LottieAnimation({ name, loop = true, autoplay = true, className = 'w-64 h-64', hideOnXs = false }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const [Player, setPlayer] = useState(null);
  const [animationData, setAnimationData] = useState(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const key = `../../assets/lottie/${name}.json`;
    const loader = lottieFiles[key];
    if (!loader) return; // Skip loading lottie-react entirely if no JSON exists

    let mounted = true;
    Promise.all([import('lottie-react'), loader()])
      .then(([lottieMod, jsonMod]) => {
        if (!mounted) return;
        setPlayer(() => lottieMod.default);
        setAnimationData(jsonMod.default || jsonMod);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [name]);

  return (
    <div ref={ref} className={`${hideOnXs ? 'hidden sm:flex' : 'flex'} items-center justify-center ${className}`}>
      {Player && animationData ? (
        <Player
          animationData={animationData}
          loop={prefersReducedMotion ? false : loop}
          autoplay={prefersReducedMotion ? false : autoplay && inView}
          className="w-full h-full"
        />
      ) : (
        <SvgFallback name={name} className="w-full h-full" />
      )}
    </div>
  );
}
