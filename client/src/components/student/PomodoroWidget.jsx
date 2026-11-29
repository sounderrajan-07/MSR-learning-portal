import { useEffect, useState } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';

export function PomodoroWidget() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
      <Timer className="w-3.5 h-3.5 text-blue-600" />
      <span className="font-mono font-semibold">{mins}:{secs}</span>
      <button onClick={() => setRunning((r) => !r)} aria-label="Toggle study timer" className="p-0.5 hover:text-blue-600">
        {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setSeconds(25 * 60);
        }}
        aria-label="Reset study timer"
        className="p-0.5 hover:text-blue-600"
      >
        <RotateCcw className="w-3 h-3" />
      </button>
    </div>
  );
}
