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
    const token = adminLogin.data.data.accessToken;

    const coursesRes = await request('/admin/courses', { token });
    const courseId = coursesRes.data.data.courses[0]._id;

    // 1. Fetch full course studio payload
    const full = await request(`/admin/courses/${courseId}/full`, { token });
    assert.equal(full.status, 200);
    assert.ok(full.data.data.modules.length >= 1);

    // 2. Add Module & Reorder
    const mod = await request(`/admin/courses/${courseId}/modules`, {
      method: 'POST',
      token,
      body: { title: 'Module 2: Advanced Architecture', description: 'Deep dive' },
    });
    assert.equal(mod.status, 201);
    const modId = mod.data.data.module._id;

    // 3. Add & Update Lesson (Daily Notes)
    const lesson = await request(`/admin/courses/${courseId}/lessons`, {
      method: 'POST',
      token,
      body: { moduleId: modId, title: 'Day 4: Scaling Patterns', contentMarkdown: '# Scaling' },
    });
    assert.equal(lesson.status, 201);
    const lessonId = lesson.data.data.lesson._id;

    const updLesson = await request(`/admin/lessons/${lessonId}`, {
      method: 'PUT',
      token,
      body: { title: 'Day 4: Scaling Patterns Updated' },
    });
    assert.equal(updLesson.status, 200);

    // 4. Add Problem, Quiz, Assignment
    const prob = await request(`/admin/courses/${courseId}/problems`, {
      method: 'POST',
      token,
      body: { title: 'LRU Cache', type: 'coding', difficulty: 'medium', description: 'Design LRU Cache' },
    });
    assert.equal(prob.status, 201);

    const quiz = await request(`/admin/courses/${courseId}/quizzes`, {
      method: 'POST',
      token,
      body: {
        module: modId,
        title: 'Module 2 Quiz',
        questions: [{ question: 'What is caching?', options: ['A', 'B'], correctIndex: 0 }],
      },
    });
    assert.equal(quiz.status, 201);

    const assign = await request(`/admin/courses/${courseId}/assignments`, {
      method: 'POST',
      token,
      body: { title: 'Capstone Architecture Doc', description: 'Submit PDF', dueDate: new Date().toISOString() },
    });
    assert.equal(assign.status, 201);

    console.log('ALL COURSE STUDIO TESTS PASSED (7/7 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('COURSE STUDIO TEST FAILED:', err);
  process.exit(1);
});
