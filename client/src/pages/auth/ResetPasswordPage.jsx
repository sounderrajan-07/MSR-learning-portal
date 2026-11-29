import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { api } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState(params.get('token') || '');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await api.post('/auth/reset-password', { token, newPassword });
      setMsg({ type: 'success', text: res.data.message });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Reset failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1120] flex justify-center items-center p-4">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Choose New Password</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Minimum 8 characters.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Reset token"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          {msg.text && (
            <p className={`text-xs ${msg.type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`}>{msg.text}</p>
          )}
          <Button type="submit" disabled={loading} className="w-full">
            <KeyRound className="w-4 h-4" /> {loading ? 'Updating...' : 'Reset Password'}
          </Button>
          <div className="text-center">
            <Link to="/login" className="text-xs text-blue-700 hover:underline">Back to login</Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
