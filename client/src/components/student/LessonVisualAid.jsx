import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Server,
  Laptop,
  FolderTree,
  GitBranch,
  Play,
  RotateCcw,
  Layers,
  LayoutGrid,
  Cpu,
  Database,
  Lock,
  Cloud,
  Award,
  Search,
  Share2,
  FileCheck2,
} from 'lucide-react';

export function LessonVisualAid({ dayNumber = 1, title = '' }) {
  const [step, setStep] = useState(0);
  const [fromSubfolder, setFromSubfolder] = useState(false);
  const [activeLandmark, setActiveLandmark] = useState('header');
  const [formMethod, setFormMethod] = useState('post');
  const [demoEmail, setDemoEmail] = useState('aarav@example.com');
  const [seoMode, setSeoMode] = useState('google');
  const [flexAlign, setFlexAlign] = useState('justify-between');
  const [reactCount, setReactCount] = useState(1);

  // Day 1: Interactive Client -> DNS -> Server HTTP Animation
  if (dayNumber === 1) {
    const labels = [
      'Ready: Click "Simulate Request" to trace how the web works.',
      'Step 1 (DNS): Looking up domain -> 142.250.190.46...',
      'Step 2 (HTTP GET): Browser sends encrypted HTTPS request to Server...',
      'Step 3 (200 OK): Server returns index.html & Chrome renders the page!',
    ];
    return (
      <div className="mb-6 p-5 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
            <Globe className="w-4 h-4" /> Interactive Visual: Client ↔ DNS ↔ Server
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep((s) => (s >= 3 ? 1 : s + 1))} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800">
              <Play className="w-3.5 h-3.5" /> {step === 0 ? 'Simulate Request' : 'Next Step'}
            </button>
            {step > 0 && (
              <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 items-center text-center py-2">
          <motion.div animate={{ scale: step === 3 ? 1.05 : 1 }} className={`p-3 rounded-xl border ${step === 3 ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
            <Laptop className="w-6 h-6 mx-auto text-blue-600 mb-1" />
            <p className="text-xs font-bold text-slate-800 dark:text-white">Client (Browser)</p>
            <p className="text-[11px] text-slate-500">Requests page</p>
          </motion.div>
          <motion.div animate={{ scale: step === 1 ? 1.08 : 1 }} className={`p-3 rounded-xl border ${step === 1 ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
            <Globe className="w-6 h-6 mx-auto text-amber-600 mb-1" />
            <p className="text-xs font-bold text-slate-800 dark:text-white">DNS + HTTPS</p>
            <p className="text-[11px] text-slate-500">{step >= 1 ? '142.250.190.46' : 'Phonebook'}</p>
          </motion.div>
          <motion.div animate={{ scale: step === 2 ? 1.08 : 1 }} className={`p-3 rounded-xl border ${step === 2 ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
            <Server className="w-6 h-6 mx-auto text-indigo-600 mb-1" />
            <p className="text-xs font-bold text-slate-800 dark:text-white">Web Server</p>
            <p className="text-[11px] text-slate-500">{step >= 2 ? '200 OK (HTML)' : 'Stores files'}</p>
          </motion.div>
        </div>
        <p className="text-xs font-medium text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-200/70 dark:border-slate-700">{labels[step]}</p>
      </div>
    );
  }

  // Day 2: Interactive Relative Path & HTTP Status Simulator
  if (dayNumber === 2) {
    return (
      <div className="mb-6 p-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/60 via-white to-blue-50/40 dark:from-slate-900 dark:to-indigo-950/20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
            <FolderTree className="w-4 h-4" /> Interactive Visual: Folder Tree &amp; Relative Path Lab
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setFromSubfolder(false)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${!fromSubfolder ? 'bg-indigo-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>Inside index.html</button>
            <button type="button" onClick={() => setFromSubfolder(true)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${fromSubfolder ? 'bg-indigo-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>Inside pages/about.html</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono space-y-1">
            <p className="font-bold text-slate-700 dark:text-slate-200">portfolio/</p>
            <p className={`pl-3 ${!fromSubfolder ? 'text-indigo-700 font-bold' : 'text-slate-500'}`}>├── index.html {!fromSubfolder && '◀ YOU ARE HERE'}</p>
            <p className="pl-3 text-slate-500">├── assets/avatar.svg</p>
            <p className={`pl-3 ${fromSubfolder ? 'text-indigo-700 font-bold' : 'text-slate-500'}`}>└── pages/about.html {fromSubfolder && '◀ YOU ARE HERE'}</p>
          </div>
          <motion.div key={String(fromSubfolder)} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono space-y-2 flex flex-col justify-center">
            <p className="text-emerald-400">✅ {fromSubfolder ? 'src="../assets/avatar.svg"  (200 OK)' : 'src="./assets/avatar.svg"  (200 OK)'}</p>
            <p className="text-red-400">❌ {fromSubfolder ? 'src="assets/avatar.svg"     (404 Not Found!)' : 'src="C:\\Users\\avatar.svg" (Blocked!)'}</p>
          </motion.div>
        </div>
      </div>
    );
  }

  // Day 3: Interactive Semantic Landmarks Map
  if (dayNumber === 3) {
    const info = {
      header: '<header> + <nav>: Top brand banner & primary navigation links.',
      main: '<main>: Unique primary page content (only 1 <main> per page!).',
      article: '<article>: Self-contained card (blog post, project, product).',
      footer: '<footer>: Bottom copyright, email, and legal links.',
    };
    return (
      <div className="mb-6 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-slate-900 space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
          <Layers className="w-4 h-4" /> Interactive Semantic HTML5 Blueprint (Click a Landmark)
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.keys(info).map((k) => (
            <button key={k} type="button" onClick={() => setActiveLandmark(k)} className={`p-2.5 rounded-xl border text-xs font-mono font-bold transition-all ${activeLandmark === k ? 'bg-emerald-700 text-white border-emerald-700 scale-[1.02]' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'}`}>
              &lt;{k}&gt;
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">{info[activeLandmark]}</p>
      </div>
    );
  }

  // Day 4: Interactive Form Method, Label Pairing & Validation Visualizer
  if (dayNumber === 4) {
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoEmail);
    return (
      <div className="mb-6 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/40 dark:bg-slate-900 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4" /> Interactive Form Lab: &lt;label for&gt;, GET vs POST &amp; Validation
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setFormMethod('get')} className={`px-3 py-1 rounded-lg text-xs font-semibold ${formMethod === 'get' ? 'bg-red-600 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>method=&quot;get&quot; (Unsafe)</button>
            <button type="button" onClick={() => setFormMethod('post')} className={`px-3 py-1 rounded-lg text-xs font-semibold ${formMethod === 'post' ? 'bg-emerald-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>method=&quot;post&quot; (Safe)</button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label htmlFor="live-demo-email" className="font-semibold text-slate-700 dark:text-slate-200 cursor-pointer underline decoration-dotted">
            Email (&lt;label for=&quot;live-demo-email&quot;&gt;):
          </label>
          <input
            id="live-demo-email"
            type="email"
            value={demoEmail}
            onChange={(e) => setDemoEmail(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono"
          />
          <span className={`font-semibold ${isValidEmail ? 'text-emerald-600' : 'text-red-600'}`}>
            {isValidEmail ? '✅ Valid type="email"' : '❌ Invalid email format'}
          </span>
        </div>
        <motion.div key={`${formMethod}-${demoEmail}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 rounded-xl bg-slate-900 font-mono text-xs text-slate-100">
          {formMethod === 'get'
            ? `❌ URL Exposed: https://site.com/login?email=${encodeURIComponent(demoEmail || '')}&password=MySecret123`
            : `✅ Request Body: POST /login -> { "email": "${demoEmail || ''}", "password": "••••••" }`}
        </motion.div>
      </div>
    );
  }

  // Day 5: Interactive SEO & Open Graph Preview
  if (dayNumber === 5) {
    return (
      <div className="mb-6 p-5 rounded-2xl border border-cyan-200 dark:border-cyan-900/60 bg-cyan-50/40 dark:bg-slate-900 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
            {seoMode === 'google' ? <Search className="w-4 h-4" /> : <Share2 className="w-4 h-4" />} Interactive SEO &amp; Open Graph Preview
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setSeoMode('google')} className={`px-3 py-1 rounded-lg text-xs font-semibold ${seoMode === 'google' ? 'bg-cyan-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>Google Snippet</button>
            <button type="button" onClick={() => setSeoMode('og')} className={`px-3 py-1 rounded-lg text-xs font-semibold ${seoMode === 'og' ? 'bg-cyan-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>WhatsApp / LinkedIn Card</button>
          </div>
        </div>
        <motion.div key={seoMode} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
          <p className="text-sm font-bold text-blue-700 dark:text-blue-400">Aarav Patel | MERN Stack Developer</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {seoMode === 'google'
              ? 'Powered by <meta name="description"> — appears under your link in Google Search.'
              : 'Powered by og:title & og:description — renders rich preview cards when shared!'}
          </p>
        </motion.div>
      </div>
    );
  }

  // Day 6: Interactive Git 3-Stage Pipeline
  if (dayNumber === 6) {
    const stages = ['Working Directory', 'git add . (Staging)', 'git commit (Local Repo)', 'git push (GitHub)'];
    return (
      <div className="mb-6 p-5 rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/40 dark:bg-slate-900 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400 flex items-center gap-1.5">
            <GitBranch className="w-4 h-4" /> Interactive Git 3-Stage Pipeline
          </span>
          <button type="button" onClick={() => setStep((s) => (s + 1) % 4)} className="px-3 py-1 rounded-lg bg-violet-700 text-white text-xs font-semibold hover:bg-violet-800">Advance Stage →</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {stages.map((st, idx) => (
            <motion.div key={st} animate={{ scale: step === idx ? 1.04 : 1 }} className={`p-2.5 rounded-xl border text-center text-xs font-semibold ${step === idx ? 'bg-violet-700 text-white border-violet-700' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`}>
              {st}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Days 7-12: CSS3 & Tailwind Flexbox Interactive Playground
  if (dayNumber >= 7 && dayNumber <= 12) {
    return (
      <div className="mb-6 p-5 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/40 dark:bg-slate-900 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
            <LayoutGrid className="w-4 h-4" /> Interactive CSS Flexbox Playground ({title})
          </span>
          <div className="flex gap-1.5">
            {['justify-start', 'justify-center', 'justify-between'].map((cls) => (
              <button key={cls} type="button" onClick={() => setFlexAlign(cls)} className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold ${flexAlign === cls ? 'bg-sky-700 text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>{cls}</button>
            ))}
          </div>
        </div>
        <div className={`flex ${flexAlign} gap-2 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700`}>
          {[1, 2, 3].map((n) => (
            <motion.div layout key={n} className="w-12 h-10 rounded-lg bg-sky-600 text-white font-bold text-xs flex items-center justify-center">Box {n}</motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Days 25-48: Interactive React State & Re-render Visualizer
  if (dayNumber >= 25 && dayNumber <= 48) {
    return (
      <div className="mb-6 p-5 rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/40 dark:bg-slate-900 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> Interactive React State → Virtual DOM Re-Render
          </span>
          <button type="button" onClick={() => setReactCount((c) => c + 1)} className="px-3 py-1 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800">
            setCount({reactCount + 1})
          </button>
        </div>
        <motion.div key={reactCount} initial={{ scale: 0.97, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }} className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
          <span className="font-mono text-slate-700 dark:text-slate-200">const [count, setCount] = useState({reactCount});</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">Rendered: {reactCount}</span>
        </motion.div>
      </div>
    );
  }

  // Days 13-24 & 49-144: Topic-Matched Animated Architecture Pipeline
  const stageMap =
    dayNumber <= 24
      ? { icon: Cpu, label: 'JS & DOM Execution Flow', steps: ['User Event', 'JS Handler', 'Logic / State', 'DOM Update'] }
      : dayNumber <= 72
        ? { icon: Server, label: 'Express REST & Middleware Pipeline', steps: ['HTTP Request', 'Middleware (Zod)', 'Controller', 'JSON 200 OK'] }
        : dayNumber <= 96
          ? { icon: Lock, label: 'MongoDB + JWT Auth Pipeline', steps: ['Login + bcrypt', 'JWT Token', 'Auth Guard', 'MongoDB Atlas'] }
          : dayNumber <= 120
            ? { icon: Cloud, label: 'Production Cloud, Redis & CI/CD', steps: ['Next.js / TS', 'Redis Cache', 'Docker Image', 'GitHub Actions'] }
            : { icon: Award, label: 'Capstone & Career Readiness Flow', steps: ['Sprint 1 API', 'Sprint 2 UI', 'Sprint 3 Deploy', 'Interview Ready'] };

  const StageIcon = stageMap.icon;
  return (
    <div className="mb-6 p-5 rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/70 to-white dark:from-slate-900 dark:to-indigo-950/20 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
          <StageIcon className="w-4 h-4" /> Interactive Flow: {stageMap.label} (Day {dayNumber})
        </span>
        <button type="button" onClick={() => setStep((s) => (s + 1) % 4)} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800">
          <Database className="w-3.5 h-3.5" /> Step Pipeline →
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {stageMap.steps.map((st, idx) => (
          <motion.div key={st} animate={{ scale: step === idx ? 1.04 : 1 }} className={`p-2.5 rounded-xl border text-center text-xs font-semibold ${step === idx ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`}>
            {st}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
