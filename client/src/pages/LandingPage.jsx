import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast';
import {
  GraduationCap,
  ArrowRight,
  Code2,
  Flame,
  Map,
  Bot,
  Award,
  CheckCircle2,
  Clock,
  ChevronDown,
  Send,
  Sparkles,
  X,
  Play,
  Menu,
  ArrowUp,
  MessageCircle,
  Terminal,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { FloatingInput } from '../components/ui/FloatingInput';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

const SANDBOX_TABS = [
  {
    id: 'mern',
    label: 'MERN API',
    file: 'server/course.route.js',
    code: `router.get('/courses/:id', protect, requireEnrollment, (req, res) => {\n  res.json({ status: 'unlocked', xp: '+25 XP' });\n});`,
    output: '✓ 200 OK — Enrollment verified · Lesson unlocked (+25 XP)',
  },
  {
    id: 'python',
    label: 'Python ML',
    file: 'train_pipeline.py',
    code: `from sklearn.ensemble import RandomForestRegressor\nmodel = RandomForestRegressor(n_estimators=100)\nprint(f"R2 Score: {model.fit(X_train, y_train).score(X_test, y_test):.2f}")`,
    output: '✓ R2 Score: 0.94 · Cross-validation passed (5/5 folds)',
  },
  {
    id: 'genai',
    label: 'GenAI RAG',
    file: 'rag_agent.js',
    code: `const chunks = await vectorStore.similaritySearch(query, 3);\nconst answer = await gemini.generate({ context: chunks, query });\nconsole.log(answer.citations);`,
    output: '✓ Grounded answer generated with 3 verified lesson citations',
  },
];

const TECH_MARQUEE = [
  'React 19', 'Node.js', 'MongoDB', 'Python 3', 'C / C++', 'PyTorch',
  'Gemini AI', 'RAG Pipelines', 'Monaco IDE', 'SQL & Pandas', 'Tailwind CSS',
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Enroll in Your Cohort', desc: 'Administrator provisions your curated track and unlocks your roadmap.' },
  { step: '02', title: 'Follow Daily Pathway', desc: 'Master one structured lesson per day with Markdown notes & personal takeaways.' },
  { step: '03', title: 'Code & Build Projects', desc: 'Run code in the Monaco IDE against test cases and submit capstone milestones.' },
  { step: '04', title: 'Earn Verified Certificate', desc: 'Keep your IST streak alive, collect XP badges, and download your PDF certificate.' },
];

const FEATURES = [
  { icon: Map, title: 'Interactive Game-Map Roadmaps', desc: 'Visual module-by-module pathways with active, completed, and locked nodes.' },
  { icon: Code2, title: 'In-Browser Monaco IDE', desc: 'VS Code engine for Python, C, C++, JavaScript, and live HTML/CSS/JS preview.' },
  { icon: Flame, title: 'Daily Streaks & Freezes', desc: 'Asia/Kolkata streak tracking, 12-week heatmap, XP levels, and streak freezes.' },
  { icon: Bot, title: 'Gemini AI Study Tutor', desc: 'Context-aware assistant that explains notes and gives hints without spoiling solutions.' },
  { icon: Award, title: 'Verified PDF Certificates', desc: 'Tamper-evident completion certificates with a public verification ID.' },
  { icon: CheckCircle2, title: 'Mentor-Graded Projects', desc: 'Submit files, GitHub repos, or live demos with rubric scoring and feedback.' },
];

const FAQS = [
  {
    q: 'How do I enroll in a course on MSR Learning Portal?',
    a: 'Courses are curated cohorts. Request student access or submit the inquiry form below—an administrator will approve your account and grant course access.',
  },
  {
    q: 'Can I practice coding directly inside the portal?',
    a: 'Yes! Every course includes practice problems with test cases and a full-screen Monaco Coding Playground.',
  },
  {
    q: 'How does the daily streak system work?',
    a: 'Completing a lesson, solving a problem, or submitting an assignment counts toward your daily streak (resetting at midnight IST).',
  },
  {
    q: 'Do I receive a certificate after completing a course?',
    a: 'Yes. Once you complete 100% of a course, you can claim an auto-generated PDF certificate with a unique verification ID.',
  },
];

export default function LandingPage() {
  const { isAuthenticated, user } = useAuthStore();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Interactive Hero Code Sandbox
  const [sandboxTab, setSandboxTab] = useState(SANDBOX_TABS[0]);
  const [sandboxOutput, setSandboxOutput] = useState('');
  const [runningSandbox, setRunningSandbox] = useState(false);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [showcaseTab, setShowcaseTab] = useState('roadmap');
  const [openFaq, setOpenFaq] = useState(0);
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    api
      .get('/public/landing')
      .then((res) => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const testimonials = data?.testimonials || [];
  useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = setInterval(() => setTestimonialIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const runHeroSandbox = () => {
    setRunningSandbox(true);
    setSandboxOutput('');
    setTimeout(() => {
      setSandboxOutput(sandboxTab.output);
      setRunningSandbox(false);
    }, 350);
  };

  const courses = data?.courses || [];
  const categories = ['All', ...new Set(courses.map((c) => c.category))];
  const filteredCourses =
    selectedCategory === 'All' ? courses : courses.filter((c) => c.category === selectedCategory);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await api.post('/public/contact', contact);
      toast.success(res.data.message);
      setContact({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send inquiry.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-[100dvh] overflow-x-hidden bg-slate-50 text-slate-800 dark:bg-[#0B1120] dark:text-slate-100">
      {/* Sticky Glass Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b border-slate-200/70 dark:border-slate-800 glass-card ${
          scrolled ? 'h-14 shadow-sm' : 'h-16'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-700 to-sky-500 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
              MSR Learning Portal
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#courses" className="hover:text-blue-600 transition-colors">Courses</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-blue-600 transition-colors">Outcomes</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden sm:block">
              {isAuthenticated ? (
                <Link to={user?.role === 'admin' ? '/admin' : '/student/dashboard'}>
                  <Button size="sm">Portal <ArrowRight className="w-4 h-4" /></Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button size="sm">Sign In <ArrowRight className="w-4 h-4" /></Button>
                </Link>
              )}
            </div>
            <button
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileMenu && (
          <div className="fixed inset-0 z-50 md:hidden flex justify-end">
            <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileMenu(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.2 }}
              className="relative w-72 bg-white dark:bg-slate-900 h-full p-6 flex flex-col justify-between z-10 shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base">MSR Portal</span>
                  <button onClick={() => setMobileMenu(false)} className="p-2 rounded-xl hover:bg-slate-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-2 text-sm font-semibold">
                  {['#courses', '#how-it-works', '#features', '#testimonials', '#faq', '#contact'].map((href) => (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setMobileMenu(false)}
                      className="py-2.5 px-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 capitalize"
                    >
                      {href.replace('#', '').replace(/-/g, ' ')}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="space-y-2.5">
                <Link to="/login" onClick={() => setMobileMenu(false)}>
                  <Button className="w-full">Sign In</Button>
                </Link>
                <Link to="/register" onClick={() => setMobileMenu(false)}>
                  <Button variant="outline" className="w-full">Request Student Access</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hero Section with Interactive Ed-Tech Code Sandbox */}
      <section className="relative bg-tech-grid py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-6 space-y-6"
          >
            <Badge tone="blue">
              <Sparkles className="w-3.5 h-3.5" /> Industry-Ready Technical Cohort LMS
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Build Production Skills with{' '}
              <span className="bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
                Interactive Pathways
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Master Full-Stack MERN, Python, C/C++, AI/ML, Generative AI, Agentic Systems, and Data Analytics with
              daily roadmaps, an in-browser Monaco IDE, streaks, and mentor-reviewed projects.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#courses">
                <Button size="lg">Explore 8 Courses <ArrowRight className="w-4 h-4" /></Button>
              </a>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  <Play className="w-4 h-4 text-blue-600" /> Sign In to Portal
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-500">
              <span><strong className="text-slate-900 dark:text-white">8</strong> Technical Tracks</span>
              <span><strong className="text-slate-900 dark:text-white">Monaco</strong> In-Browser IDE</span>
              <span><strong className="text-slate-900 dark:text-white">Verified</strong> PDF Certificates</span>
            </div>
          </motion.div>

          {/* Interactive Code Sandbox Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <Card className="overflow-hidden border-slate-200 dark:border-slate-800 shadow-2xl shadow-blue-900/10">
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {SANDBOX_TABS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSandboxTab(t);
                        setSandboxOutput('');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        sandboxTab.id === t.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <Button size="sm" onClick={runHeroSandbox} loading={runningSandbox}>
                  <Play className="w-3.5 h-3.5" /> Run
                </Button>
              </div>

              <div className="bg-slate-950 p-4 sm:p-5 text-xs font-mono text-slate-200 space-y-3">
                <div className="text-slate-500 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-sky-400" /> {sandboxTab.file}
                </div>
                <pre className="overflow-x-auto leading-6 text-sky-100">{sandboxTab.code}</pre>
                <div className="pt-3 border-t border-slate-800 min-h-[36px] flex items-center">
                  {sandboxOutput ? (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-emerald-400 font-semibold"
                    >
                      {sandboxOutput}
                    </motion.span>
                  ) : (
                    <span className="text-slate-500">Click "Run" to preview interactive execution...</span>
                  )}
                </div>
              </div>

              <div className="bg-blue-50/70 dark:bg-slate-900 px-4 py-3 flex items-center justify-between text-xs border-t border-slate-200 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" /> Demo: student@demo.com / Student@123
                </span>
                <Link to="/login" className="font-bold text-blue-700 dark:text-blue-400 hover:underline">
                  Try Full IDE →
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Infinite Tech Marquee */}
      <div className="border-y border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
            <span
              key={idx}
              className="text-xs font-bold tracking-wide text-slate-500 dark:text-slate-400 uppercase whitespace-nowrap flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Course Catalog */}
      <section id="courses" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <Badge tone="blue" className="mb-2">8 Career Tracks</Badge>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Structured Technical Courses</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <Card
                key={course._id}
                hover
                onClick={() => setSelectedCourse(course)}
                className="cursor-pointer overflow-hidden h-full flex flex-col group hover:border-blue-400 transition-all"
              >
                <div className="h-1 bg-gradient-to-r from-blue-600 to-sky-400" />
                <div className="h-40 bg-blue-50 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    loading="lazy"
                    width="400"
                    height="160"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <Badge tone="blue">{course.level}</Badge>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
                    {course.shortDescription}
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-base font-extrabold text-blue-700 dark:text-sky-400">
                      ₹{(course.discountPrice ?? course.price).toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-bold text-blue-600">Preview →</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white dark:bg-slate-900/60 border-y border-slate-200/70 dark:border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge tone="blue" className="mb-2">How It Works</Badge>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">4 Steps to Verified Mastery</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-700 to-sky-500 text-white font-extrabold text-base flex items-center justify-center shadow-md mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="py-12 bg-gradient-to-r from-blue-800 via-blue-700 to-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-extrabold">{statsInView ? <AnimatedCounter value={data?.stats?.coursesCount || 8} /> : 0}</div>
            <p className="text-xs text-blue-100 mt-1">Technical Tracks</p>
          </div>
          <div>
            <div className="text-3xl font-extrabold">{statsInView ? <AnimatedCounter value={data?.stats?.studentsCount || 120} suffix="+" /> : 0}</div>
            <p className="text-xs text-blue-100 mt-1">Active Learners</p>
          </div>
          <div>
            <div className="text-3xl font-extrabold">{statsInView ? <AnimatedCounter value={94} suffix="%" /> : 0}</div>
            <p className="text-xs text-blue-100 mt-1">Completion Rate</p>
          </div>
          <div>
            <div className="text-3xl font-extrabold">4.9/5</div>
            <p className="text-xs text-blue-100 mt-1">Average Rating</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* 4-Tab Interactive Platform Showcase */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <Badge tone="blue" className="mb-2">Inside the Portal</Badge>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Experience the Workspace</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {[
              { id: 'roadmap', label: 'Game-Map Roadmap' },
              { id: 'ide', label: 'Monaco IDE' },
              { id: 'ai', label: 'Gemini AI Tutor' },
              { id: 'cert', label: 'Verified Certificate' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setShowcaseTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  showcaseTab === t.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <Card className="p-6 sm:p-8 max-w-4xl mx-auto bg-gradient-to-br from-blue-50/60 via-white to-sky-50/60 dark:from-slate-900 dark:to-slate-800">
            {showcaseTab === 'roadmap' && (
              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/30"><strong className="text-emerald-700">✓ Day 1</strong><p className="mt-1 font-semibold">ES6+ & Async Patterns</p></div>
                <div className="p-4 rounded-xl bg-blue-50 border-2 border-blue-500 dark:bg-blue-950/40"><strong className="text-blue-700">● Day 2 (Active)</strong><p className="mt-1 font-semibold">React Hooks & State</p></div>
                <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 dark:bg-slate-800"><strong className="text-slate-500">Day 3</strong><p className="mt-1 font-semibold">Express & MongoDB API</p></div>
              </div>
            )}
            {showcaseTab === 'ide' && (
              <div className="p-4 rounded-xl bg-slate-900 text-sky-100 font-mono text-xs">
                <p className="text-emerald-400">// Auto-evaluated against visible & hidden test cases</p>
                <p className="mt-2">Status: ACCEPTED (2/2 test cases passed in 14ms) · +50 XP</p>
              </div>
            )}
            {showcaseTab === 'ai' && (
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-blue-600 text-white w-fit ml-auto">How does async/await differ from Promises?</div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 max-w-lg">
                  <strong>Gemini AI Tutor:</strong> <code>async/await</code> is syntactic sugar over Promises that lets you write asynchronous code sequentially with <code>try/catch</code>.
                </div>
              </div>
            )}
            {showcaseTab === 'cert' && (
              <div className="p-5 rounded-xl border-2 border-blue-300 bg-white dark:bg-slate-900 text-center space-y-1">
                <Award className="w-8 h-8 text-amber-500 mx-auto" />
                <p className="text-xs font-bold text-blue-700 uppercase">Certificate of Completion</p>
                <p className="text-lg font-extrabold">Full Stack Web Development (MERN)</p>
                <p className="text-xs text-slate-400">Verification ID: MSR-2026-DEMO99 · Instant PDF Download</p>
              </div>
            )}
          </Card>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="blue" className="mb-2">Platform Capabilities</Badge>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Built for Technical Mastery</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, idx) => (
            <Card key={idx} hover className="p-6 h-full group hover:border-blue-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge tone="blue" className="mb-2">Student Outcomes</Badge>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">What Our Learners Say</h2>
          {testimonials.length > 0 && (
            <div>
              <Card className="p-8 shadow-md">
                <p className="text-base text-slate-700 dark:text-slate-200 italic mb-5">
                  "{testimonials[testimonialIdx].quote}"
                </p>
                <p className="font-bold text-slate-900 dark:text-white">{testimonials[testimonialIdx].name}</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">
                  {testimonials[testimonialIdx].role} · {testimonials[testimonialIdx].course}
                </p>
              </Card>
              <div className="flex items-center justify-center gap-3 mt-4">
                <button
                  onClick={() => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                  className="p-2 rounded-full border border-slate-200 dark:border-slate-700"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setTestimonialIdx((i) => (i + 1) % testimonials.length)}
                  className="p-2 rounded-full border border-slate-200 dark:border-slate-700"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ + Contact */}
      <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <Badge tone="blue" className="mb-2">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <Card key={idx} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full min-h-[48px] px-5 py-3.5 text-left flex items-center justify-between font-semibold text-sm"
                >
                  {item.q}
                  <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400">{item.a}</div>}
              </Card>
            ))}
          </div>
        </div>

        <div id="contact">
          <Badge tone="blue" className="mb-2">Admissions</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">Request Enrollment</h2>
          <Card className="p-6">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <FloatingInput
                id="contact-name"
                label="Full Name"
                required
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
              />
              <FloatingInput
                id="contact-email"
                type="email"
                label="Email Address"
                required
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
              <textarea
                required
                rows={4}
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
                placeholder="Which course are you interested in?"
                className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800 text-sm"
              />
              <Button type="submit" loading={sending} className="w-full">
                <Send className="w-4 h-4" /> Send Inquiry
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Course Preview Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setSelectedCourse(null)}
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl">
              <Card className="p-6 sm:p-8 rounded-t-3xl sm:rounded-2xl space-y-4 max-h-[85dvh] overflow-y-auto">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge tone="blue" className="mb-1.5">{selectedCourse.level} · {selectedCourse.duration}</Badge>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedCourse.title}</h3>
                  </div>
                  <button onClick={() => setSelectedCourse(null)} className="p-2 rounded-xl hover:bg-slate-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{selectedCourse.description}</p>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-blue-700">
                    ₹{(selectedCourse.discountPrice ?? selectedCourse.price).toLocaleString('en-IN')}
                  </span>
                  <a href="#contact" onClick={() => setSelectedCourse(null)}>
                    <Button size="md">Request Access <ArrowRight className="w-4 h-4" /></Button>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-slate-900 text-slate-300 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 font-bold text-white text-sm">
            <GraduationCap className="w-5 h-5 text-sky-400" /> MSR Learning Portal
          </div>
          <p>© {new Date().getFullYear()} MSR Learning Portal. All rights reserved.</p>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
        {showTopBtn && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
        <a
          href="#contact"
          aria-label="Quick enquiry"
          className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
