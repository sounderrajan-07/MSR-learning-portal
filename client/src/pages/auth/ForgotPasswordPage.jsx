import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', text: '', devToken: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '', devToken: '' });
    try {
      const res = await api.post('/auth/forgot-password', { email });
      setStatus({
        type: 'success',
        text: res.data.message,
        devToken: res.data.data?.devResetToken || '',
      });
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Request failed', devToken: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1120] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md mb-4">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-700">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>
      </div>
      <Card className="w-full max-w-md p-8">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Reset Your Password</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Enter your registered email address and we will send you a password reset link.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {status.text && (
            <div className={`p-3 rounded-xl text-xs ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
              <p>{status.text}</p>
              {status.devToken && (
                <Link to={`/reset-password?token=${status.devToken}`} className="underline font-semibold block mt-1">
                  Dev Mode: Click here to reset password →
                </Link>
              )}
            </div>
          )}
          <Button type="submit" disabled={loading} className="w-full">
            <Mail className="w-4 h-4" /> {loading ? 'Sending...' : 'Send Reset Link'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
