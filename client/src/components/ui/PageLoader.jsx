import { LottieAnimation } from './LottieAnimation';

export function PageLoader({ text = 'Loading MSR Learning Portal...' }) {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0B1120] p-6">
      <LottieAnimation name="loading" className="w-36 h-36" />
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-3 animate-pulse">{text}</p>
    </div>
  );
}
