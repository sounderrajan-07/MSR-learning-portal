import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { BookOpen, Lock, Clock, ArrowRight, AlertCircle, Tag, CreditCard, X, FileText } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { ProgressRing } from '../../components/ui/ProgressRing';

export default function MyCoursesPage() {
  const [data, setData] = useState({ enrolled: [], lockedCourses: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Checkout state
  const [checkoutCourse, setCheckoutCourse] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paying, setPaying] = useState(false);
  const [paidInvoice, setPaidInvoice] = useState(null);

  const loadCourses = () =>
    api
      .get('/courses/my-courses')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load courses'));

  useEffect(() => {
    loadCourses().finally(() => setLoading(false));
  }, []);

  const openCheckout = (course) => {
    setCheckoutCourse(course);
    setCouponCode('');
    setAppliedCoupon(null);
    setPaidInvoice(null);
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const res = await api.post('/payments/validate-coupon', {
        code: couponCode,
        courseId: checkoutCourse._id,
      });
      setAppliedCoupon(res.data.data.coupon);
      toast.success(`Coupon ${res.data.data.coupon.code} applied!`);
    } catch (err) {
      setAppliedCoupon(null);
      toast.error(err.response?.data?.message || 'Invalid coupon');
    }
  };

  const handlePayAndEnroll = async () => {
    setPaying(true);
    try {
      const orderRes = await api.post('/payments/create-order', {
        courseId: checkoutCourse._id,
        couponCode: appliedCoupon?.code || '',
      });
      const verifyRes = await api.post('/payments/verify', {
        orderId: orderRes.data.data.orderId,
      });
      setPaidInvoice(verifyRes.data.data.invoice);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
      toast.success(`Enrolled in ${checkoutCourse.title}!`);
      await loadCourses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-64" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 flex items-center gap-3 text-rose-600">
        <AlertCircle className="w-5 h-5" />
        <span className="text-sm">{error}</span>
      </Card>
    );
  }

  const basePrice = checkoutCourse ? (checkoutCourse.discountPrice ?? checkoutCourse.price) : 0;
  const discount = appliedCoupon
    ? appliedCoupon.discountType === 'percentage'
      ? Math.round((basePrice * appliedCoupon.discountValue) / 100)
      : appliedCoupon.discountValue
    : 0;
  const finalPrice = Math.max(0, basePrice - discount);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" /> My Enrolled Courses ({data.enrolled.length})
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Continue your active cohorts or review completed modules.
        </p>

        {data.enrolled.length === 0 ? (
          <Card className="p-8 mt-4 text-center text-sm text-slate-500">
            You are not enrolled in any courses yet. Unlock a course below!
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            {data.enrolled.map((item, idx) => (
              <motion.div key={item._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }}>
                <Card hover className="overflow-hidden flex flex-col sm:flex-row h-full">
                  <div className="sm:w-44 h-40 sm:h-auto bg-gradient-to-br from-blue-700 to-sky-500 shrink-0 flex items-center justify-center">
                    {item.course.thumbnail ? (
                      <img src={item.course.thumbnail} alt={item.course.title} className="w-full h-full object-cover" />
                    ) : (
                      <BookOpen className="w-10 h-10 text-white/80" />
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <Badge tone="blue">{item.course.level}</Badge>
                        <ProgressRing percent={item.completionPercent} size={48} strokeWidth={5} />
                      </div>
                      <h2 className="font-bold text-base text-slate-900 dark:text-white mb-1">{item.course.title}</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.completedCount} of {item.totalLessons} daily lessons completed
                      </p>
                    </div>
                    <div className="mt-4">
                      <Link to={`/student/courses/${item.course._id}`}>
                        <Button size="sm" className="w-full">
                          Open Roadmap <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {data.lockedCourses.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-slate-400" /> Explore & Unlock More Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {data.lockedCourses.map((course) => (
              <Card key={course._id} hover className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge tone="slate">{course.category}</Badge>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">{course.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{course.shortDescription}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-700 dark:text-blue-400">
                    ₹{(course.discountPrice ?? course.price).toLocaleString('en-IN')}
                  </span>
                  <Button size="sm" variant="secondary" onClick={() => openCheckout(course)}>
                    <CreditCard className="w-3.5 h-3.5" /> Unlock Course
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Checkout & Coupon Modal */}
      {checkoutCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <Card className="w-full max-w-md p-6 rounded-t-3xl sm:rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">{paidInvoice ? 'Enrollment Confirmed!' : 'Unlock Course'}</h3>
              <button onClick={() => setCheckoutCourse(null)} className="p-1.5 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {paidInvoice ? (
              <div className="space-y-4 text-center py-4">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  You now have full access to <strong>{checkoutCourse.title}</strong>!
                </p>
                <div className="flex gap-2 justify-center">
                  <a href={`/api/v1/payments/invoices/${paidInvoice.invoiceNumber}/pdf`} target="_blank" rel="noreferrer">
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4" /> Download Invoice ({paidInvoice.invoiceNumber})
                    </Button>
                  </a>
                  <Link to={`/student/courses/${checkoutCourse._id}`}>
                    <Button size="sm">Start Learning →</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800 text-xs space-y-1">
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{checkoutCourse.title}</p>
                  <p className="text-slate-500">{checkoutCourse.duration} · {checkoutCourse.level}</p>
                </div>

                <div className="flex gap-2">
                  <input
                    placeholder="Coupon Code (optional)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleApplyCoupon}>
                    <Tag className="w-3.5 h-3.5" /> Apply
                  </Button>
                </div>

                <div className="space-y-1 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span>Course Price</span>
                    <span>₹{basePrice.toLocaleString('en-IN')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Coupon Discount ({appliedCoupon.code})</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm pt-1">
                    <span>Total Payable</span>
                    <span className="text-blue-700">₹{finalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <Button onClick={handlePayAndEnroll} loading={paying} className="w-full">
                  <CreditCard className="w-4 h-4" /> Pay & Unlock Immediately
                </Button>
              </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
