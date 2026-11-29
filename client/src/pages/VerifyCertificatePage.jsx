import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, CheckCircle2, XCircle, Download } from 'lucide-react';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function VerifyCertificatePage() {
  const { verificationId } = useParams();
  const [cert, setCert] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/certificates/verify/${verificationId}`)
      .then((res) => setCert(res.data.data.certificate))
      .catch(() => setError('Certificate not found or invalid verification ID.'));
  }, [verificationId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1120] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-8 text-center space-y-4">
        <Award className="w-12 h-12 text-blue-700 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">MSR Certificate Verification</h1>
        {error ? (
          <div className="p-4 rounded-xl bg-rose-50 text-rose-700 text-sm flex items-center justify-center gap-2">
            <XCircle className="w-5 h-5" /> {error}
          </div>
        ) : cert ? (
          <div className="space-y-3 text-sm">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs">
              <CheckCircle2 className="w-4 h-4" /> {cert.status === 'valid' ? 'Valid Certificate' : 'Revoked'}
            </div>
            <p className="text-slate-500">Awarded to</p>
            <p className="text-2xl font-bold text-blue-700">{cert.student?.name}</p>
            <p className="text-slate-600 dark:text-slate-300">for completing <strong>{cert.course?.title}</strong></p>
            <p className="text-xs text-slate-400">
              ID: {cert.verificationId} · Issued {new Date(cert.issuedAt).toLocaleDateString()}
            </p>
            <a href={`/api/v1/certificates/${cert.verificationId}/pdf`} target="_blank" rel="noreferrer" className="inline-block pt-2">
              <Button size="sm"><Download className="w-4 h-4" /> Download PDF</Button>
            </a>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Verifying...</p>
        )}
        <div className="pt-2">
          <Link to="/" className="text-xs text-blue-700 hover:underline">← Return to MSR Learning Portal</Link>
        </div>
      </Card>
    </div>
  );
}
