import assert from 'node:assert/strict';
import http from 'node:http';
import { connectDB, disconnectDB } from '../config/db.js';
import { createApp } from '../app.js';
import { seedDatabase } from '../seeders/seed.js';

async function runTests() {
  await connectDB();
  await seedDatabase({ silent: true });

  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://localhost:${port}/api/v1`;

  const request = async (path, { method = 'GET', body, token } = {}) => {
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await res.json() : await res.arrayBuffer();
    return { status: res.status, data, contentType };
  };

  try {
    const adminLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'admin@demo.com', password: 'Admin@123' },
    });
    const adminToken = adminLogin.data.data.accessToken;

    const studentLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    const studentToken = studentLogin.data.data.accessToken;

    // 1. Create coupon & validate
    const coupon = await request('/admin/coupons', {
      method: 'POST',
      token: adminToken,
      body: { code: 'MSR20', discountType: 'percentage', discountValue: 20 },
    });
    assert.equal(coupon.status, 201);

    const catalog = await request('/courses/catalog');
    const targetCourse = catalog.data.data.courses[3];

    // 2. Create mock payment order with coupon & verify -> auto-generates invoice
    const order = await request('/payments/create-order', {
      method: 'POST',
      token: studentToken,
      body: { courseId: targetCourse._id, couponCode: 'MSR20' },
    });
    assert.equal(order.status, 201);

    const verify = await request('/payments/verify', {
      method: 'POST',
      token: studentToken,
      body: { orderId: order.data.data.orderId },
    });
    assert.equal(verify.status, 200);
    const invoiceNumber = verify.data.data.invoice.invoiceNumber;
    assert.ok(invoiceNumber.startsWith('INV-'));

    // 3. Download PDF invoice
    const pdf = await request(`/payments/invoices/${invoiceNumber}/pdf`);
    assert.equal(pdf.status, 200);
    assert.ok(pdf.contentType.includes('application/pdf'));

    // 4. Admin payments list & refund
    const payments = await request('/admin/payments', { token: adminToken });
    assert.equal(payments.status, 200);
    assert.ok(payments.data.data.totalCollected > 0);

    const refund = await request(`/admin/payments/${verify.data.data.payment._id}/refund`, {
      method: 'POST',
      token: adminToken,
    });
    assert.equal(refund.status, 200);
    assert.equal(refund.data.data.payment.status, 'refunded');

    console.log('ALL PHASE 8 TESTS PASSED (5/5 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 8 TEST FAILED:', err);
  process.exit(1);
});
