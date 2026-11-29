import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LottieAnimation } from '../components/ui/LottieAnimation';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0B1120] p-6 text-center">
      <LottieAnimation name="404" className="w-72 h-48 mb-4" />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Oops! Page Not Found</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-6">
        The learning pathway or page you are looking for does not exist or has been moved.
      </p>
      <Link to="/">
        <Button size="md">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Button>
      </Link>
    </div>
  );
}
