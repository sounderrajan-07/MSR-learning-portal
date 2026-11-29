import {
  Doubt,
  Announcement,
  Batch,
  Attendance,
  Setting,
  ActivityLog,
  Lesson,
  Problem,
  Enrollment,
  Notification,
  User,
  Course,
} from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const askAiAssistant = asyncHandler(async (req, res) => {
  const { question, lessonId = null, problemId = null } = req.body;
  if (!question?.trim()) throw new ApiError(400, 'Question is required');

  let contextText = '';
  let mode = 'general';

  if (lessonId) {
    const lesson = await Lesson.findById(lessonId).select('title contentMarkdown topics').lean();
    if (lesson) {
      mode = 'lesson';
      contextText = `Lesson "${lesson.title}" (Topics: ${lesson.topics?.join(', ')})`;
    }
  } else if (problemId) {
    const problem = await Problem.findById(problemId).select('title hints description').lean();
    if (problem) {
      mode = 'problem_hint';
      contextText = `Problem "${problem.title}". Hints: ${problem.hints?.join(' | ')}`;
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const systemPrompt =
        mode === 'problem_hint'
          ? 'You are a helpful coding tutor. Give conceptual guidance and hints ONLY. Never reveal the full solution code.'
          : 'You are the MSR Learning Portal AI Study Assistant. Explain concepts clearly and concisely.';

      for (const model of ['gemini-3.8-flash', 'gemini-2.5-flash']) {
        const gRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `${systemPrompt}\nContext: ${contextText}\nStudent Question: ${question}` }] }],
            }),
          }
        );
        const gJson = await gRes.json();
        const gReply = gJson?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (gReply) {
          return res.status(200).json(new ApiResponse(200, { reply: gReply, mode, model }, 'AI response generated'));
        }
      }
    } catch {
      // Fallback below
    }
  }

  const apiKey = process.env.AI_API_KEY;
  if (apiKey) {
    try {
      const systemPrompt =
        mode === 'problem_hint'
          ? 'You are a helpful coding tutor. Give conceptual guidance and hints ONLY. Never reveal the full solution code.'
          : 'You are the MSR Learning Portal AI Study Assistant. Explain concepts clearly and concisely.';

      const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.AI_MODEL || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: `${systemPrompt}\nContext: ${contextText}` },
            { role: 'user', content: question },
          ],
          max_tokens: 350,
        }),
      });
      const json = await aiRes.json();
      const reply = json.choices?.[0]?.message?.content;
      if (reply) {
        return res.status(200).json(new ApiResponse(200, { reply, mode }, 'AI response generated'));
      }
    } catch {
      // Fallback below
    }
  }

  // Deterministic smart tutor fallback when AI_API_KEY is unset
  let reply = `Here is a structured study tip for your question ("${question.slice(0, 80)}"): Break the concept into inputs, core logic, and edge cases, then test a minimal example in the Coding Playground.`;
  if (mode === 'problem_hint') {
    reply = `Hint (without spoiling the solution): Focus on ${contextText || 'identifying the data structure that gives O(n) lookup'}. Try tracing a small 3-element input step by step.`;
  } else if (mode === 'lesson') {
    reply = `For ${contextText}: Review the code snippet in the lesson notes, experiment with modifying one parameter in the Playground, and write a 2-line summary in your Personal Notes.`;
  }

  res.status(200).json(new ApiResponse(200, { reply, mode }, 'AI response generated'));
});

export const globalSearch = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.status(200).json(new ApiResponse(200, { lessons: [], problems: [] }, 'Empty query'));

  const enrollments = await Enrollment.find({
    student: req.user._id,
    status: { $in: ['active', 'completed'] },
  }).lean();
  const courseIds = enrollments.map((e) => e.course);

  const [lessons, problems] = await Promise.all([
    Lesson.find({ course: { $in: courseIds }, title: { $regex: q, $options: 'i' } })
      .select('title dayNumber course')
      .limit(6)
      .lean(),
    Problem.find({ course: { $in: courseIds }, title: { $regex: q, $options: 'i' } })
      .select('title difficulty course')
      .limit(6)
      .lean(),
  ]);

  res.status(200).json(new ApiResponse(200, { lessons, problems }, 'Search results'));
});

export const getLessonDoubts = asyncHandler(async (req, res) => {
  const doubts = await Doubt.find({ course: req.params.courseId, lesson: req.params.lessonId })
    .populate('student', 'name')
    .populate('replies.author', 'name role')
    .sort({ createdAt: -1 })
    .lean();
  res.status(200).json(new ApiResponse(200, { doubts }, 'Doubts fetched'));
});

export const createLessonDoubt = asyncHandler(async (req, res) => {
  const { question } = req.body;
  if (!question?.trim()) throw new ApiError(400, 'Question is required');
  const doubt = await Doubt.create({
    student: req.user._id,
    course: req.params.courseId,
    lesson: req.params.lessonId,
    question: question.trim(),
  });
  res.status(201).json(new ApiResponse(201, { doubt }, 'Doubt posted'));
});

export const adminListDoubts = asyncHandler(async (_req, res) => {
  const doubts = await Doubt.find()
    .populate('student', 'name email')
    .populate('course', 'title')
    .populate('lesson', 'title dayNumber')
    .sort({ createdAt: -1 })
    .lean();
  res.status(200).json(new ApiResponse(200, { doubts }, 'All doubts fetched'));
});

export const adminReplyDoubt = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const doubt = await Doubt.findById(req.params.doubtId);
  if (!doubt) throw new ApiError(404, 'Doubt not found');

  doubt.replies.push({ author: req.user._id, role: 'admin', message });
  doubt.status = 'answered';
  await doubt.save();

  await Notification.create({
    user: doubt.student,
    title: 'Instructor Replied to Your Doubt',
    message: message.slice(0, 120),
    type: 'lesson',
    link: `/student/courses/${doubt.course}/lessons/${doubt.lesson}`,
  });

  res.status(200).json(new ApiResponse(200, { doubt }, 'Reply posted'));
});

export const adminCreateAnnouncement = asyncHandler(async (req, res) => {
  const { title, content, targetAudience = 'all', pinned = false } = req.body;
  const ann = await Announcement.create({
    title,
    content,
    targetAudience,
    pinned,
    createdBy: req.user._id,
  });
  res.status(201).json(new ApiResponse(201, { announcement: ann }, 'Announcement published'));
});

export const adminListBatches = asyncHandler(async (_req, res) => {
  const batches = await Batch.find().populate('course', 'title').sort({ createdAt: -1 }).lean();
  res.status(200).json(new ApiResponse(200, { batches }, 'Batches fetched'));
});

export const adminCreateBatch = asyncHandler(async (req, res) => {
  const { name, courseId, startDate, scheduleText, liveClassLink = '' } = req.body;
  const batch = await Batch.create({
    name,
    course: courseId,
    startDate: new Date(startDate || Date.now()),
    scheduleText,
    liveClassLink,
  });
  res.status(201).json(new ApiResponse(201, { batch }, 'Batch created'));
});

export const adminGetSettingsAndLogs = asyncHandler(async (_req, res) => {
  const [settings, logs] = await Promise.all([
    Setting.findOne({ key: 'platform' }).lean(),
    ActivityLog.find().populate('user', 'name email role').sort({ createdAt: -1 }).limit(30).lean(),
  ]);
  res.status(200).json(new ApiResponse(200, { settings, logs }, 'Settings and logs fetched'));
});

export const adminUpdateSettings = asyncHandler(async (req, res) => {
  const settings = await Setting.findOneAndUpdate(
    { key: 'platform' },
    req.body,
    { upsert: true, returnDocument: 'after' }
  ).lean();
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_UPDATE_SETTINGS', metadata: req.body });
  res.status(200).json(new ApiResponse(200, { settings }, 'Platform settings updated'));
});

export const adminExportBackup = asyncHandler(async (_req, res) => {
  const [users, courses, enrollments, settings] = await Promise.all([
    User.find().select('-passwordHash').lean(),
    Course.find().lean(),
    Enrollment.find().lean(),
    Setting.find().lean(),
  ]);
  res.status(200).json(
    new ApiResponse(200, { exportedAt: new Date().toISOString(), users, courses, enrollments, settings }, 'Backup exported')
  );
});

export const getStudentLiveClasses = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    student: req.user._id,
    status: { $in: ['active', 'completed'] },
  }).lean();
  const courseIds = enrollments.map((e) => e.course);
  const batches = await Batch.find({ course: { $in: courseIds }, isActive: true })
    .populate('course', 'title')
    .sort({ startDate: 1 })
    .lean();
  res.status(200).json(new ApiResponse(200, { batches }, 'Live classes fetched'));
});

export const adminMarkAttendance = asyncHandler(async (req, res) => {
  const { batchId, date, records = [] } = req.body;
  const doc = await Attendance.findOneAndUpdate(
    { batch: batchId, date },
    { batch: batchId, date, records, markedBy: req.user._id },
    { upsert: true, returnDocument: 'after' }
  ).lean();
  res.status(200).json(new ApiResponse(200, { attendance: doc }, 'Attendance saved'));
});

export const adminGetBatchAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.find({ batch: req.params.batchId })
    .populate('records.student', 'name email')
    .sort({ date: -1 })
    .limit(15)
    .lean();
  res.status(200).json(new ApiResponse(200, { attendance: records }, 'Attendance history fetched'));
});
