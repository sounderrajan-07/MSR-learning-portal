import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { LogIn, ArrowLeft, GraduationCap } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ThemeToggle } from '../../components/ui/ThemeToggle';
import { FloatingInput } from '../../components/ui/FloatingInput';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'admin' ? '/admin' : '/student/dashboard', { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid email or password';
      setError(msg);
      setShakeKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    setEmail(role === 'student' ? 'student@demo.com' : 'admin@demo.com');
    setPassword(role === 'student' ? 'Student@123' : 'Admin@123');
    setError('');
  };

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-12 bg-slate-50 dark:bg-[#0B1120] overflow-x-hidden">
      {/* Left Blue Gradient Welcome Panel */}
      <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-sky-500 text-white p-6 sm:p-10 flex flex-col justify-between">
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Home
          </Link>
          <ThemeToggle />
        </div>

        <div className="my-6 flex flex-col items-center text-center">
          <LottieAnimation name="login-welcome" className="w-44 h-40 sm:w-64 sm:h-56" />
          <h2 className="text-2xl font-extrabold mt-4">Welcome Back to MSR</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xs mt-2">
            Pick up right where you left off on your daily pathway, streaks, and coding challenges.
          </p>
        </div>

        <div className="hidden lg:flex items-center justify-center gap-2 text-xs text-blue-100">
          <GraduationCap className="w-4 h-4" /> Role-based Student & Admin Portal
        </div>
      </div>

      {/* Right Login Card */}
      <div className="lg:col-span-7 flex items-center justify-center p-4 sm:p-8">
        <motion.div
          key={shakeKey}
          initial={shakeKey > 0 ? { x: -10 } : { opacity: 0, y: 14 }}
          animate={shakeKey > 0 ? { x: [0, -10, 10, -8, 8, 0] } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <Card className="p-6 sm:p-8 shadow-xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sign In</h1>
              <p className="text-xs text-slate-500 mt-1">Enter your cohort credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FloatingInput
                id="login-email"
                type="email"
                label="Email Address"
                required
                value={email}
                valid={/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div>
                <FloatingInput
                  id="login-password"
                  type="password"
                  label="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex justify-end mt-1.5">
                  <Link to="/forgot-password" className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline">
                    Forgot password?
                  </Link>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
                  {error}
                </div>
              )}

              <Button type="submit" loading={loading} className="w-full">
                <LogIn className="w-4 h-4" /> Sign In
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-center text-slate-500 mb-3">Quick Demo Credentials</p>
              <div className="grid grid-cols-2 gap-2.5">
                <Button type="button" variant="secondary" size="sm" onClick={() => fillDemo('student')}>
                  Demo Student
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => fillDemo('admin')}>
                  Demo Admin
                </Button>
              </div>
              <p className="text-xs text-center text-slate-500 mt-4">
                New to MSR?{' '}
                <Link to="/register" className="text-blue-700 dark:text-blue-400 font-semibold hover:underline">
                  Request Student Access
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
