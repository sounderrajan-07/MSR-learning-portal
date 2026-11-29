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
    const data = await res.json();
    return { status: res.status, data };
  };

  try {
    const adminLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'admin@demo.com', password: 'Admin@123' },
    });
    const adminToken = adminLogin.data.data.accessToken;

    // 1. Overview KPIs
    const overview = await request('/admin/overview', { token: adminToken });
    assert.equal(overview.status, 200);
    assert.equal(overview.data.data.kpis.totalCourses, 8);

    // 2. Bulk import & list students
    const bulk = await request('/admin/students/bulk-import', {
      method: 'POST',
      token: adminToken,
      body: {
        rows: [
          { name: 'Bulk User 1', email: 'bulk1@example.com', college: 'IIT' },
          { name: 'Bulk User 2', email: 'bulk2@example.com', college: 'NIT' },
        ],
      },
    });
    assert.equal(bulk.status, 201);
    assert.equal(bulk.data.data.created, 2);

    const students = await request('/admin/students?search=Bulk', { token: adminToken });
    assert.equal(students.status, 200);
    assert.equal(students.data.data.students.length, 2);

    // 3. Create & duplicate course
    const newCourse = await request('/admin/courses', {
      method: 'POST',
      token: adminToken,
      body: { title: 'System Design Mastery', description: 'Scalable distributed systems.', price: 12000 },
    });
    assert.equal(newCourse.status, 201);
    const courseId = newCourse.data.data.course._id;

    const dup = await request(`/admin/courses/${courseId}/duplicate`, { method: 'POST', token: adminToken });
    assert.equal(dup.status, 201);

    // 4. Enroll bulk student in new course
    const studentId = students.data.data.students[0]._id;
    const enroll = await request(`/admin/students/${studentId}/enroll`, {
      method: 'POST',
      token: adminToken,
      body: { courseId },
    });
    assert.equal(enroll.status, 200);

    console.log('ALL PHASE 7 TESTS PASSED (5/5 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 7 TEST FAILED:', err);
  process.exit(1);
});
