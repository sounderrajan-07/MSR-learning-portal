import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { ArrowLeft, ArrowRight, UserPlus, Sparkles } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FloatingInput } from '../../components/ui/FloatingInput';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

const BENEFITS = [
  'Interactive game-map roadmaps for 8 technical tracks',
  'Built-in Monaco IDE with Python, C, C++ & JS execution',
  'Daily IST streaks, XP leaderboards & verified PDF certificates',
];

const COURSE_OPTIONS = [
  'Full Stack Web Development (MERN)',
  'Python Programming',
  'C and C++ Programming',
  'AI Tools and Prompt Engineering',
  'AI/ML (Artificial Intelligence and Machine Learning)',
  'Generative AI and Application Development',
  'Agentic AI and Automation',
  'Data Analytics',
];

function getPasswordStrength(pw = '') {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score; // 0..4
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [benefitIdx, setBenefitIdx] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    college: '',
    courseInterest: COURSE_OPTIONS[0],
  });
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setBenefitIdx((i) => (i + 1) % BENEFITS.length), 3500);
    return () => clearInterval(id);
  }, []);

  const strength = getPasswordStrength(form.password);
  const strengthColors = ['bg-slate-200', 'bg-rose-500', 'bg-amber-500', 'bg-blue-500', 'bg-emerald-500'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep((s) => s + 1);
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        college: form.college,
      });
      setCompleted(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      toast.success(res.data.message || 'Registration submitted!');
      setTimeout(() => navigate('/login'), 2200);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-12 bg-slate-50 dark:bg-[#0B1120] overflow-x-hidden">
      {/* Left Blue Gradient Panel */}
      <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-sky-500 text-white p-6 sm:p-10 flex flex-col justify-between">
        <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <span className="text-xs font-bold tracking-wider uppercase text-sky-200">MSR Portal</span>
        </div>

        <div className="my-6 flex flex-col items-center text-center">
          <LottieAnimation name="signup-register" className="w-44 h-40 sm:w-64 sm:h-56" />
          <h2 className="text-xl sm:text-2xl font-extrabold mt-4">Start Your Engineering Cohort</h2>
          <div className="h-10 mt-2 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={benefitIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="text-xs sm:text-sm text-blue-100 max-w-xs"
              >
                <Sparkles className="w-3.5 h-3.5 inline mr-1" />
                {BENEFITS[benefitIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <p className="hidden lg:block text-[11px] text-blue-100/80 text-center">
          Curated cohort access · Admin-approved enrollment
        </p>
      </div>

      {/* Right Multi-Step Form */}
      <div className="lg:col-span-7 flex items-center justify-center p-4 sm:p-8">
        <Card className="w-full max-w-md p-6 sm:p-8 shadow-xl">
          {completed ? (
            <div className="py-8 text-center space-y-4">
              <LottieAnimation name="success-check" className="w-28 h-28 mx-auto" loop={false} />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Application Submitted!</h2>
              <p className="text-xs text-slate-500">Redirecting you to login...</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2 flex-1">
                      <div
                        className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                          step >= s ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 3 && (
                        <div className={`h-1 flex-1 rounded-full ${step > s ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-800'}`} />
                      )}
                    </div>
                  ))}
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {step === 1 ? 'Create Account' : step === 2 ? 'Your Details' : 'Choose Your Track'}
                </h1>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-3.5"
                    >
                      <FloatingInput
                        id="reg-name"
                        label="Full Name"
                        required
                        value={form.name}
                        valid={form.name.length >= 2}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                      <FloatingInput
                        id="reg-email"
                        type="email"
                        label="Email Address"
                        required
                        value={form.email}
                        valid={/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      <FloatingInput
                        id="reg-pw"
                        type="password"
                        label="Password (min 8 chars)"
                        required
                        minLength={8}
                        value={form.password}
                        valid={strength >= 3}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                      />
                      {/* Password Strength Meter */}
                      <div className="space-y-1">
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((bar) => (
                            <div
                              key={bar}
                              className={`h-1.5 rounded-full transition-colors ${
                                strength >= bar ? strengthColors[strength] : 'bg-slate-200 dark:bg-slate-800'
                              }`}
                            />
                          ))}
                        </div>
                        {form.password && (
                          <p className="text-[11px] text-slate-500">Strength: {strengthLabels[strength]}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-3.5"
                    >
                      <FloatingInput
                        id="reg-phone"
                        label="Phone Number (optional)"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                      <FloatingInput
                        id="reg-college"
                        label="College / Organization (optional)"
                        value={form.college}
                        onChange={(e) => setForm({ ...form, college: e.target.value })}
                      />
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      className="space-y-2.5"
                    >
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Primary Course Interest
                      </label>
                      <select
                        value={form.courseInterest}
                        onChange={(e) => setForm({ ...form, courseInterest: e.target.value })}
                        className="w-full min-h-[48px] px-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                      >
                        {COURSE_OPTIONS.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex gap-2.5 pt-2">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)} className="flex-1">
                      Back
                    </Button>
                  )}
                  <Button type="submit" loading={loading} className="flex-1">
                    {step < 3 ? (
                      <>Continue <ArrowRight className="w-4 h-4" /></>
                    ) : (
                      <>Submit <UserPlus className="w-4 h-4" /></>
                    )}
                  </Button>
                </div>
              </form>

              <p className="text-xs text-center text-slate-500 mt-5">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-blue-700 dark:text-blue-400 hover:underline">
                  Sign In
                </Link>
              </p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
