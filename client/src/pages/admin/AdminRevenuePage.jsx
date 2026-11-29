import { useEffect, useState } from 'react';
import { IndianRupee, Plus, Download, Tag, RefreshCw, FileText } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function AdminRevenuePage() {
  const [paymentsData, setPaymentsData] = useState({ payments: [], totalCollected: 0, totalPendingDues: 0 });
  const [coupons, setCoupons] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [manualForm, setManualForm] = useState({
    studentId: '',
    courseId: '',
    amount: 9999,
    mode: 'upi',
    installmentNumber: 1,
    totalInstallments: 1,
    pendingDueAmount: 0,
    notes: '',
  });
  const [couponForm, setCouponForm] = useState({ code: '', discountType: 'percentage', discountValue: 20, maxUses: 50 });

  const load = async () => {
    const [pRes, cRes, sRes, crRes] = await Promise.all([
      api.get('/admin/payments'),
      api.get('/admin/coupons'),
      api.get('/admin/students'),
      api.get('/admin/courses'),
    ]);
    setPaymentsData(pRes.data.data);
    setCoupons(cRes.data.data.coupons || []);
    const stList = sRes.data.data.students || [];
    const crList = crRes.data.data.courses || [];
    setStudents(stList);
    setCourses(crList);
    if (!manualForm.studentId && stList[0]) setManualForm((f) => ({ ...f, studentId: stList[0]._id }));
    if (!manualForm.courseId && crList[0]) setManualForm((f) => ({ ...f, courseId: crList[0]._id }));
  };

  useEffect(() => {
    load();
  }, []);

  const handleManualPayment = async (e) => {
    e.preventDefault();
    await api.post('/admin/payments/manual', manualForm);
    load();
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    await api.post('/admin/coupons', couponForm);
    setCouponForm({ code: '', discountType: 'percentage', discountValue: 20, maxUses: 50 });
    load();
  };

  const exportCsv = () => {
    const csv = ['Invoice,Student,Course,Amount,Mode,Status,PendingDue']
      .concat(
        paymentsData.payments.map(
          (p) =>
            `"${p.invoiceNumber || ''}","${p.student?.name}","${p.course?.title}",${p.finalAmount},${p.mode},${p.status},${p.pendingDueAmount || 0}`
        )
      )
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'msr-revenue-report.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <IndianRupee className="w-6 h-6 text-blue-600" /> Revenue, Coupons & Invoices
        </h1>
        <Button variant="outline" size="sm" onClick={exportCsv}>
          <Download className="w-4 h-4" /> Export Revenue CSV
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="p-5">
          <p className="text-xs text-slate-500">Total Collected</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            ₹{(paymentsData.totalCollected || 0).toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-slate-500">Pending Installment Dues</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            ₹{(paymentsData.totalPendingDues || 0).toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-slate-500">Active Coupons</p>
          <p className="text-2xl font-bold text-blue-700 mt-1">{coupons.filter((c) => c.isActive).length}</p>
        </Card>
      </div>

      {/* Manual Payment + Coupon Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5 space-y-4">
          <h2 className="font-semibold text-sm">Record Manual / UPI / Cash Payment</h2>
          <form onSubmit={handleManualPayment} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <select
              value={manualForm.studentId}
              onChange={(e) => setManualForm({ ...manualForm, studentId: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              {students.map((s) => (
                <option key={s._id} value={s._id}>{s.name} ({s.email})</option>
              ))}
            </select>
            <select
              value={manualForm.courseId}
              onChange={(e) => setManualForm({ ...manualForm, courseId: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              {courses.map((c) => (
                <option key={c._id} value={c._id}>{c.title}</option>
              ))}
            </select>
            <input
              type="number"
              required
              placeholder="Amount Paid (INR)"
              value={manualForm.amount}
              onChange={(e) => setManualForm({ ...manualForm, amount: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <select
              value={manualForm.mode}
              onChange={(e) => setManualForm({ ...manualForm, mode: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="upi">UPI</option>
              <option value="cash">Cash</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
            <input
              type="number"
              placeholder="Pending Due (INR)"
              value={manualForm.pendingDueAmount}
              onChange={(e) => setManualForm({ ...manualForm, pendingDueAmount: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <Button type="submit" size="sm">
              <Plus className="w-3.5 h-3.5" /> Record & Issue Invoice
            </Button>
          </form>
        </Card>

        <Card className="p-5 space-y-4">
          <h2 className="font-semibold text-sm flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-blue-600" /> Coupon Codes
          </h2>
          <form onSubmit={handleCreateCoupon} className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <input
              required
              placeholder="CODE (e.g. MSR20)"
              value={couponForm.code}
              onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <select
              value={couponForm.discountType}
              onChange={(e) => setCouponForm({ ...couponForm, discountType: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="percentage">% Off</option>
              <option value="flat">Flat ₹</option>
            </select>
            <input
              type="number"
              required
              value={couponForm.discountValue}
              onChange={(e) => setCouponForm({ ...couponForm, discountValue: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <Button type="submit" size="sm">Add Coupon</Button>
          </form>

          <div className="flex flex-wrap gap-2">
            {coupons.map((cp) => (
              <button
                key={cp._id}
                onClick={async () => {
                  await api.patch(`/admin/coupons/${cp._id}/toggle`);
                  load();
                }}
                className="text-xs"
              >
                <Badge tone={cp.isActive ? 'green' : 'slate'}>
                  {cp.code} ({cp.discountType === 'percentage' ? `${cp.discountValue}%` : `₹${cp.discountValue}`}) · Used {cp.usedCount}
                </Badge>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Payments Table */}
      <Card className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5">Student</th>
              <th className="p-3.5">Course</th>
              <th className="p-3.5">Amount / Due</th>
              <th className="p-3.5">Mode / Status</th>
              <th className="p-3.5 text-right">Invoice / Refund</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paymentsData.payments.map((p) => (
              <tr key={p._id}>
                <td className="p-3.5 font-medium">{p.student?.name}</td>
                <td className="p-3.5">{p.course?.title}</td>
                <td className="p-3.5">
                  ₹{p.finalAmount.toLocaleString('en-IN')}
                  {p.pendingDueAmount > 0 && <span className="text-amber-600 ml-1">(Due: ₹{p.pendingDueAmount})</span>}
                </td>
                <td className="p-3.5 space-x-1">
                  <Badge tone="slate">{p.mode}</Badge>
                  <Badge tone={p.status === 'paid' ? 'green' : p.status === 'refunded' ? 'red' : 'amber'}>{p.status}</Badge>
                </td>
                <td className="p-3.5 text-right space-x-2">
                  {p.invoiceNumber && (
                    <a
                      href={`/api/v1/payments/invoices/${p.invoiceNumber}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" /> {p.invoiceNumber}
                    </a>
                  )}
                  {p.status !== 'refunded' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={async () => {
                        await api.post(`/admin/payments/${p._id}/refund`);
                        load();
                      }}
                    >
                      <RefreshCw className="w-3 h-3 text-rose-500" /> Refund
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
