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
    // 1. Healthcheck
    const health = await request('/health');
    assert.equal(health.status, 200);
    assert.equal(health.data.success, true);

    // 2. Public catalog (8 courses)
    const catalog = await request('/courses/catalog');
    assert.equal(catalog.status, 200);
    assert.equal(catalog.data.data.courses.length, 8);
    const allCourses = catalog.data.data.courses;

    // 3. Student login
    const studentLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    assert.equal(studentLogin.status, 200);
    const studentToken = studentLogin.data.data.accessToken;
    assert.ok(studentToken);

    // 4. Student /me
    const me = await request('/auth/me', { token: studentToken });
    assert.equal(me.status, 200);
    assert.equal(me.data.data.user.email, 'student@demo.com');

    // 5. Student blocked from admin route (RBAC)
    const studentAdminAttempt = await request('/admin/overview', { token: studentToken });
    assert.equal(studentAdminAttempt.status, 403);

    // 6. Student can access enrolled course
    const myCourses = await request('/courses/my-courses', { token: studentToken });
    assert.equal(myCourses.status, 200);
    assert.equal(myCourses.data.data.enrolled.length, 2);
    const enrolledId = myCourses.data.data.enrolled[0].course._id;

    const enrolledContent = await request(`/courses/${enrolledId}/content`, { token: studentToken });
    assert.equal(enrolledContent.status, 200);
    assert.ok(enrolledContent.data.data.lessons.length >= 3);
    assert.ok(enrolledContent.data.data.problems.length >= 3);
    assert.ok(enrolledContent.data.data.assignments.length >= 1);

    // 7. Student blocked from unenrolled course (Backend enrollment guard)
    const unenrolledCourse = allCourses.find(
      (c) => !myCourses.data.data.enrolled.some((e) => e.course._id === c._id)
    );
    assert.ok(unenrolledCourse);
    const unenrolledAttempt = await request(`/courses/${unenrolledCourse._id}/content`, {
      token: studentToken,
    });
    assert.equal(unenrolledAttempt.status, 403);

    // 8. Admin login & admin overview
    const adminLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'admin@demo.com', password: 'Admin@123' },
    });
    assert.equal(adminLogin.status, 200);
    const adminToken = adminLogin.data.data.accessToken;

    const adminOverview = await request('/admin/overview', { token: adminToken });
    assert.equal(adminOverview.status, 200);
    assert.equal(adminOverview.data.data.kpis.totalCourses, 8);

    // 9. Account lockout after 5 failed logins
    for (let i = 0; i < 5; i++) {
      await request('/auth/login', {
        method: 'POST',
        body: { email: 'student@demo.com', password: 'WrongPassword123' },
      });
    }
    const lockedAttempt = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    assert.equal(lockedAttempt.status, 423);

    console.log('ALL PHASE 1 TESTS PASSED (9/9 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 1 TEST FAILED:', err);
  process.exit(1);
});
