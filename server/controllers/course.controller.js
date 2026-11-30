import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Course, Module, Lesson, Problem, Assignment, Enrollment, Progress, User, Streak, Badge } from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function getTodayIST() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export const downloadLessonPdf = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  const lesson = await Lesson.findOne({ _id: lessonId, course: courseId }).populate('module', 'title').lean();
  if (!lesson) throw new ApiError(404, 'Lesson not found');

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="Day-${lesson.dayNumber}-Study-Notes.pdf"`);

  const { default: PDFDocument } = await import('pdfkit');
  const doc = new PDFDocument({ margin: 48, size: 'A4' });
  doc.pipe(res);

  doc.fontSize(10).fillColor('#2563EB').text(`MSR LEARNING PORTAL • ${lesson.module?.title || 'MERN Stack'} • DAY ${lesson.dayNumber}`);
  doc.moveDown(0.3);
  doc.fontSize(20).fillColor('#0F172A').text(lesson.title);
  doc.moveDown(0.8);

  doc.fontSize(13).fillColor('#1E3A8A').text('Study Notes');
  doc.moveDown(0.3);
  doc.fontSize(10.5).fillColor('#334155').text(
    (lesson.contentMarkdown || '').replace(/[#*`]/g, ''),
    { lineGap: 3 }
  );

  if (lesson.keyTakeaways?.length) {
    doc.moveDown(1);
    doc.fontSize(13).fillColor('#1E3A8A').text('Key Takeaways');
    doc.moveDown(0.3);
    lesson.keyTakeaways.forEach((t, idx) => {
      doc.fontSize(10.5).fillColor('#334155').text(`${idx + 1}. ${t}`, { lineGap: 2 });
    });
  }

  if (lesson.practicePrograms?.length) {
    doc.moveDown(1);
    doc.fontSize(13).fillColor('#1E3A8A').text('Practice Programs');
    doc.moveDown(0.3);
    lesson.practicePrograms.forEach((p, idx) => {
      doc.fontSize(11).fillColor('#0F172A').text(`${idx + 1}. ${p.title} (${p.language || 'code'})`);
      if (p.code) doc.font('Courier').fontSize(9).fillColor('#1E293B').text(p.code);
      if (p.expectedOutput) doc.font('Helvetica').fontSize(9.5).fillColor('#059669').text(`Expected Output: ${p.expectedOutput}`);
      doc.font('Helvetica').moveDown(0.5);
    });
  }

  doc.end();
});

export const downloadLessonPptx = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  const lesson = await Lesson.findOne({ _id: lessonId, course: courseId }).populate('module', 'title').lean();
  if (!lesson) throw new ApiError(404, 'Lesson not found');

  // If a pre-built .pptx exists on disk (e.g. Day 1), stream it directly
  if (lesson.pptUrl && lesson.pptUrl.endsWith('.pptx')) {
    const relPath = lesson.pptUrl.replace(/^\/api\/v1\/curriculum\//, '').replace(/^\/curriculum\//, '');
    const diskPath = path.resolve(__dirname, '../../curriculum', relPath);
    if (fs.existsSync(diskPath)) {
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      );
      res.setHeader('Content-Disposition', `attachment; filename="Day-${lesson.dayNumber}-Presentation.pptx"`);
      return fs.createReadStream(diskPath).pipe(res);
    }
  }

  // Otherwise dynamically build a styled 16:9 .pptx presentation for ANY of the 144 days
  const { default: PptxGenJS } = await import('pptxgenjs');
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'MSR Learning Portal';
  pptx.title = `Day ${lesson.dayNumber}: ${lesson.title}`;

  const C = { navy: '1E3A8A', indigo: '2563EB', dark: '0F172A', muted: '475569', bg: 'F8FAFC', white: 'FFFFFF', codeBg: '0F172A', codeFg: 'E2E8F0' };
  const addHeader = (slide, heading) => {
    slide.background = { color: C.bg };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.indigo } });
    slide.addText(`${lesson.module?.title || 'MERN Stack'} • Day ${lesson.dayNumber}`, { x: 0.6, y: 0.28, w: 8.8, h: 0.28, fontSize: 11, bold: true, color: C.indigo });
    slide.addText(heading, { x: 0.6, y: 0.56, w: 8.8, h: 0.55, fontSize: 22, bold: true, color: C.dark });
  };

  // Slide 1: Title
  const s1 = pptx.addSlide();
  s1.background = { color: C.navy };
  s1.addText('MSR LEARNING PORTAL • 6-MONTH MERN STACK', { x: 0.8, y: 1.2, w: 8.4, h: 0.4, fontSize: 13, bold: true, color: '93C5FD' });
  s1.addText(`Day ${lesson.dayNumber}: ${lesson.title}`, { x: 0.8, y: 1.8, w: 8.4, h: 1.6, fontSize: 30, bold: true, color: C.white });
  s1.addText(`${lesson.module?.title || ''}  |  Estimated Duration: ${lesson.estimatedMinutes || 150} min`, { x: 0.8, y: 3.7, w: 8.4, h: 0.5, fontSize: 14, color: 'E2E8F0' });
  s1.addNotes(`Welcome to Day ${lesson.dayNumber}: ${lesson.title}.`);

  // Slide 2: Topics & Learning Flow
  const s2 = pptx.addSlide();
  addHeader(s2, 'Topics & Session Roadmap');
  const topics = (lesson.topics?.length ? lesson.topics : ['Core Concepts', 'Live Coding', 'Hands-On Practice']).map((t) => ({
    text: t,
    options: { bullet: true, breakLine: true, paraSpaceAfter: 10 },
  }));
  s2.addText(topics, { x: 0.7, y: 1.45, w: 8.6, h: 3.6, fontSize: 16, color: C.dark, valign: 'top' });

  // Slide 3: Core Notes Summary
  const s3 = pptx.addSlide();
  addHeader(s3, 'Core Concept Summary');
  const cleanSummary = (lesson.contentMarkdown || '')
    .replace(/```[\s\S]*?```/g, '[Code Example in Portal]')
    .replace(/[#*`]/g, '')
    .split('\n')
    .filter((line) => line.trim())
    .slice(0, 10)
    .join('\n');
  s3.addText(cleanSummary.slice(0, 950), { x: 0.7, y: 1.4, w: 8.6, h: 3.8, fontSize: 13, color: C.dark, valign: 'top' });

  // Slide 4: Practice Program
  if (lesson.practicePrograms?.length) {
    const p = lesson.practicePrograms[0];
    const s4 = pptx.addSlide();
    addHeader(s4, `Practice Program: ${p.title}`);
    s4.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 1.4, w: 8.8, h: 3.0, fill: { color: C.codeBg }, rectRadius: 0.08 });
    s4.addText((p.code || '').slice(0, 700), { x: 0.85, y: 1.55, w: 8.3, h: 2.7, fontFace: 'Consolas', fontSize: 12, color: C.codeFg, valign: 'top' });
    if (p.expectedOutput) {
      s4.addText(`Expected Output: ${p.expectedOutput}`, { x: 0.6, y: 4.55, w: 8.8, h: 0.6, fontSize: 12, bold: true, color: '059669' });
    }
  }

  // Slide 5: Key Takeaways
  const s5 = pptx.addSlide();
  addHeader(s5, 'Key Takeaways & Next Steps');
  const takeaways = (lesson.keyTakeaways?.length ? lesson.keyTakeaways : [`Review Day ${lesson.dayNumber} notes and complete hands-on exercises.`]).map((t) => ({
    text: t,
    options: { bullet: true, breakLine: true, paraSpaceAfter: 10 },
  }));
  s5.addText(takeaways, { x: 0.7, y: 1.45, w: 8.6, h: 3.6, fontSize: 15, color: C.dark, valign: 'top' });

  const buffer = await pptx.write({ outputType: 'nodebuffer' });
  res.setHeader(
    'Content-Type',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  );
  res.setHeader('Content-Disposition', `attachment; filename="Day-${lesson.dayNumber}-Presentation.pptx"`);
  res.send(buffer);
});

export const getPublicCatalog = asyncHandler(async (_req, res) => {
  const courses = await Course.find({ status: 'published' }).sort({ createdAt: 1 }).lean();
  res.status(200).json(new ApiResponse(200, { courses }, 'Catalog fetched'));
});

export const getMyCourses = asyncHandler(async (req, res) => {
  const [enrollments, progressList, allCourses] = await Promise.all([
    Enrollment.find({ student: req.user._id, status: { $in: ['active', 'completed'] } })
      .populate('course')
      .lean(),
    Progress.find({ student: req.user._id }).lean(),
    Course.find({ status: 'published' }).sort({ createdAt: 1 }).lean(),
  ]);

  const progressMap = new Map(progressList.map((p) => [p.course.toString(), p]));

  const enrolled = await Promise.all(
    enrollments
      .filter((e) => e.course)
      .map(async (e) => {
        const totalLessons = await Lesson.countDocuments({ course: e.course._id });
        const prog = progressMap.get(e.course._id.toString());
        const completedCount = prog?.completedLessons?.length || 0;
        const completionPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
        return {
          ...e,
          totalLessons,
          completedCount,
          completionPercent,
        };
      })
  );

  const enrolledIds = new Set(enrolled.map((e) => e.course._id.toString()));
  const lockedCourses = allCourses.filter((c) => !enrolledIds.has(c._id.toString()));

  res.status(200).json(new ApiResponse(200, { enrolled, lockedCourses }, 'My courses fetched'));
});

export const getCourseContent = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const course = await Course.findById(courseId).lean();
  if (!course) throw new ApiError(404, 'Course not found');

  const [modules, lessons, problems, assignments, progress] = await Promise.all([
    Module.find({ course: courseId }).sort({ order: 1 }).lean(),
    Lesson.find({ course: courseId }).sort({ dayNumber: 1, order: 1 }).lean(),
    Problem.find({ course: courseId }).sort({ order: 1 }).lean(),
    Assignment.find({ course: courseId }).sort({ dueDate: 1 }).lean(),
    Progress.findOne({ student: req.user._id, course: courseId }).lean(),
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        course,
        modules,
        lessons,
        problems,
        assignments,
        progress: progress || {
          completedLessons: [],
          bookmarks: [],
          personalNotes: [],
          completionPercent: 0,
        },
      },
      'Course content fetched'
    )
  );
});

export const getLessonDetail = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  const [lesson, allLessons, progress] = await Promise.all([
    Lesson.findOne({ _id: lessonId, course: courseId }).populate('module', 'title').lean(),
    Lesson.find({ course: courseId }).sort({ dayNumber: 1, order: 1 }).select('_id title dayNumber').lean(),
    Progress.findOneAndUpdate(
      { student: req.user._id, course: courseId },
      { $set: { lastAccessedLesson: lessonId } },
      { upsert: true, returnDocument: 'after' }
    ).lean(),
  ]);

  if (!lesson) throw new ApiError(404, 'Lesson not found');

  const idx = allLessons.findIndex((l) => l._id.toString() === lessonId);
  const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
  const noteEntry = progress?.personalNotes?.find((n) => n.lesson?.toString() === lessonId);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        lesson,
        prevLesson,
        nextLesson,
        isCompleted: progress?.completedLessons?.some((id) => id.toString() === lessonId) || false,
        isBookmarked: progress?.bookmarks?.some((id) => id.toString() === lessonId) || false,
        personalNote: noteEntry?.content || '',
      },
      'Lesson fetched'
    )
  );
});

export const toggleLessonComplete = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  const lesson = await Lesson.findOne({ _id: lessonId, course: courseId }).lean();
  if (!lesson) throw new ApiError(404, 'Lesson not found');

  let progress = await Progress.findOne({ student: req.user._id, course: courseId });
  if (!progress) {
    progress = await Progress.create({ student: req.user._id, course: courseId });
  }

  const alreadyCompleted = progress.completedLessons.some((id) => id.toString() === lessonId);
  let xpAwarded = 0;

  if (alreadyCompleted) {
    progress.completedLessons = progress.completedLessons.filter((id) => id.toString() !== lessonId);
  } else {
    progress.completedLessons.push(lesson._id);
    progress.studyTimeMinutes += lesson.estimatedMinutes || 30;
    xpAwarded = lesson.xpReward || 25;

    // Award XP & update level
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { xp: xpAwarded } },
      { returnDocument: 'after' }
    );
    if (updatedUser) {
      const newLevel = Math.floor(updatedUser.xp / 200) + 1;
      if (newLevel !== updatedUser.level) {
        updatedUser.level = newLevel;
        await updatedUser.save();
      }
    }

    // Update daily streak in Asia/Kolkata
    const today = getTodayIST();
    const streak = await Streak.findOne({ student: req.user._id });
    if (streak && streak.lastActiveDate !== today) {
      streak.currentStreak += 1;
      streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
      streak.lastActiveDate = today;
      streak.activityHistory.push({ date: today, count: 1, minutesStudied: lesson.estimatedMinutes || 30 });
      await streak.save();
    }

    // Unlock FIRST_LESSON badge if not yet earned
    await Badge.findOneAndUpdate(
      { code: 'FIRST_LESSON', 'earnedBy.student': { $ne: req.user._id } },
      { $push: { earnedBy: { student: req.user._id } } }
    );
  }

  const totalLessons = await Lesson.countDocuments({ course: courseId });
  progress.completionPercent = totalLessons > 0 ? Math.round((progress.completedLessons.length / totalLessons) * 100) : 0;
  await progress.save();

  res.status(200).json(
    new ApiResponse(
      200,
      {
        isCompleted: !alreadyCompleted,
        completionPercent: progress.completionPercent,
        xpAwarded,
      },
      !alreadyCompleted ? 'Lesson marked as complete!' : 'Lesson marked as incomplete'
    )
  );
});

export const toggleLessonBookmark = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  let progress = await Progress.findOne({ student: req.user._id, course: courseId });
  if (!progress) progress = await Progress.create({ student: req.user._id, course: courseId });

  const exists = progress.bookmarks.some((id) => id.toString() === lessonId);
  if (exists) {
    progress.bookmarks = progress.bookmarks.filter((id) => id.toString() !== lessonId);
  } else {
    progress.bookmarks.push(lessonId);
  }
  await progress.save();

  res.status(200).json(new ApiResponse(200, { isBookmarked: !exists }, 'Bookmark updated'));
});

export const savePersonalNote = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;
  const { content = '' } = req.body;

  let progress = await Progress.findOne({ student: req.user._id, course: courseId });
  if (!progress) progress = await Progress.create({ student: req.user._id, course: courseId });

  const idx = progress.personalNotes.findIndex((n) => n.lesson?.toString() === lessonId);
  if (idx >= 0) {
    progress.personalNotes[idx].content = content;
    progress.personalNotes[idx].updatedAt = new Date();
  } else {
    progress.personalNotes.push({ lesson: lessonId, content, updatedAt: new Date() });
  }
  await progress.save();

  res.status(200).json(new ApiResponse(200, { content }, 'Personal note saved'));
});
