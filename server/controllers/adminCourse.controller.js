import {
  Course,
  Module,
  Lesson,
  Problem,
  Quiz,
  Assignment,
  AssignmentSubmission,
  ActivityLog,
} from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const adminListCourses = asyncHandler(async (_req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 }).lean();
  const enriched = await Promise.all(
    courses.map(async (c) => ({
      ...c,
      moduleCount: await Module.countDocuments({ course: c._id }),
      lessonCount: await Lesson.countDocuments({ course: c._id }),
      problemCount: await Problem.countDocuments({ course: c._id }),
      quizCount: await Quiz.countDocuments({ course: c._id }),
      assignmentCount: await Assignment.countDocuments({ course: c._id }),
    }))
  );
  res.status(200).json(new ApiResponse(200, { courses: enriched }, 'Courses fetched'));
});

export const adminGetCourseFull = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const course = await Course.findById(id).lean();
  if (!course) throw new ApiError(404, 'Course not found');

  const [modules, lessons, problems, quizzes, assignments] = await Promise.all([
    Module.find({ course: id }).sort({ order: 1 }).lean(),
    Lesson.find({ course: id }).sort({ order: 1, dayNumber: 1 }).lean(),
    Problem.find({ course: id }).sort({ order: 1 }).lean(),
    Quiz.find({ course: id }).sort({ createdAt: 1 }).lean(),
    Assignment.find({ course: id }).sort({ dueDate: 1 }).lean(),
  ]);

  res.status(200).json(
    new ApiResponse(200, { course, modules, lessons, problems, quizzes, assignments }, 'Full course studio data fetched')
  );
});

export const adminCreateCourse = asyncHandler(async (req, res) => {
  const { title, description, price = 0, duration = '8 Weeks', level = 'Beginner', category = 'General', status = 'draft' } = req.body;
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Date.now().toString().slice(-4);

  const course = await Course.create({
    title,
    slug,
    shortDescription: description.slice(0, 140),
    description,
    price: Number(price),
    duration,
    level,
    category,
    status,
  });

  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_CREATE_COURSE', entityType: 'Course', entityId: course._id });
  res.status(201).json(new ApiResponse(201, { course }, 'Course created'));
});

export const adminUpdateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' }).lean();
  if (!course) throw new ApiError(404, 'Course not found');
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_UPDATE_COURSE', entityType: 'Course', entityId: course._id });
  res.status(200).json(new ApiResponse(200, { course }, 'Course updated'));
});

export const adminDuplicateCourse = asyncHandler(async (req, res) => {
  const orig = await Course.findById(req.params.id).lean();
  if (!orig) throw new ApiError(404, 'Course not found');

  const copy = await Course.create({
    ...orig,
    _id: undefined,
    title: `${orig.title} (Copy)`,
    slug: `${orig.slug}-copy-${Date.now().toString().slice(-4)}`,
    status: 'draft',
  });
  res.status(201).json(new ApiResponse(201, { course: copy }, 'Course duplicated'));
});

export const adminDeleteCourse = asyncHandler(async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  await Promise.all([
    Module.deleteMany({ course: req.params.id }),
    Lesson.deleteMany({ course: req.params.id }),
    Problem.deleteMany({ course: req.params.id }),
    Quiz.deleteMany({ course: req.params.id }),
    Assignment.deleteMany({ course: req.params.id }),
  ]);
  res.status(200).json(new ApiResponse(200, null, 'Course deleted'));
});

// --- Modules & Reorder ---
export const adminAddModule = asyncHandler(async (req, res) => {
  const count = await Module.countDocuments({ course: req.params.id });
  const mod = await Module.create({
    course: req.params.id,
    title: req.body.title,
    description: req.body.description || '',
    order: count + 1,
    weekNumber: Number(req.body.weekNumber) || count + 1,
    estimatedHours: Number(req.body.estimatedHours) || 4,
  });
  res.status(201).json(new ApiResponse(201, { module: mod }, 'Module added'));
});

export const adminUpdateModule = asyncHandler(async (req, res) => {
  const mod = await Module.findByIdAndUpdate(req.params.moduleId, req.body, { returnDocument: 'after' }).lean();
  if (!mod) throw new ApiError(404, 'Module not found');
  res.status(200).json(new ApiResponse(200, { module: mod }, 'Module updated'));
});

export const adminDeleteModule = asyncHandler(async (req, res) => {
  await Module.findByIdAndDelete(req.params.moduleId);
  await Lesson.deleteMany({ module: req.params.moduleId });
  res.status(200).json(new ApiResponse(200, null, 'Module and its lessons deleted'));
});

export const adminReorderContent = asyncHandler(async (req, res) => {
  const { moduleIds = [], lessonIds = [] } = req.body;
  await Promise.all([
    ...moduleIds.map((mId, idx) => Module.findByIdAndUpdate(mId, { order: idx + 1, weekNumber: idx + 1 })),
    ...lessonIds.map((lId, idx) => Lesson.findByIdAndUpdate(lId, { order: idx + 1, dayNumber: idx + 1 })),
  ]);
  res.status(200).json(new ApiResponse(200, null, 'Roadmap order saved'));
});

// --- Lessons (Daily Notes) ---
export const adminAddLesson = asyncHandler(async (req, res) => {
  const {
    moduleId,
    title,
    dayNumber,
    contentMarkdown = '# New Lesson\n\nStart writing notes...',
    videoUrl = '',
    estimatedMinutes = 30,
    xpReward = 25,
    topics = [],
  } = req.body;
  const count = await Lesson.countDocuments({ course: req.params.id });
  const lesson = await Lesson.create({
    course: req.params.id,
    module: moduleId,
    title,
    dayNumber: Number(dayNumber) || count + 1,
    order: count + 1,
    topics,
    contentMarkdown,
    videoUrl,
    estimatedMinutes: Number(estimatedMinutes),
    xpReward: Number(xpReward),
  });
  res.status(201).json(new ApiResponse(201, { lesson }, 'Lesson added'));
});

export const adminUpdateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndUpdate(req.params.lessonId, req.body, { returnDocument: 'after' }).lean();
  if (!lesson) throw new ApiError(404, 'Lesson not found');
  res.status(200).json(new ApiResponse(200, { lesson }, 'Lesson updated'));
});

export const adminDeleteLesson = asyncHandler(async (req, res) => {
  await Lesson.findByIdAndDelete(req.params.lessonId);
  res.status(200).json(new ApiResponse(200, null, 'Lesson deleted'));
});

// --- Practice Problems ---
export const adminAddProblem = asyncHandler(async (req, res) => {
  const count = await Problem.countDocuments({ course: req.params.id });
  const problem = await Problem.create({
    ...req.body,
    course: req.params.id,
    order: count + 1,
  });
  res.status(201).json(new ApiResponse(201, { problem }, 'Problem created'));
});

export const adminUpdateProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findByIdAndUpdate(req.params.problemId, req.body, { returnDocument: 'after' }).lean();
  if (!problem) throw new ApiError(404, 'Problem not found');
  res.status(200).json(new ApiResponse(200, { problem }, 'Problem updated'));
});

export const adminDeleteProblem = asyncHandler(async (req, res) => {
  await Problem.findByIdAndDelete(req.params.problemId);
  res.status(200).json(new ApiResponse(200, null, 'Problem deleted'));
});

// --- Module Quizzes ---
export const adminAddQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.create({
    ...req.body,
    course: req.params.id,
  });
  res.status(201).json(new ApiResponse(201, { quiz }, 'Quiz created'));
});

export const adminUpdateQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findByIdAndUpdate(req.params.quizId, req.body, { returnDocument: 'after' }).lean();
  if (!quiz) throw new ApiError(404, 'Quiz not found');
  res.status(200).json(new ApiResponse(200, { quiz }, 'Quiz updated'));
});

export const adminDeleteQuiz = asyncHandler(async (req, res) => {
  await Quiz.findByIdAndDelete(req.params.quizId);
  res.status(200).json(new ApiResponse(200, null, 'Quiz deleted'));
});

// --- Assignments & Final Project Milestones ---
export const adminAddAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.create({
    ...req.body,
    course: req.params.id,
  });
  res.status(201).json(new ApiResponse(201, { assignment }, 'Assignment created'));
});

export const adminUpdateAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findByIdAndUpdate(req.params.assignmentId, req.body, { returnDocument: 'after' }).lean();
  if (!assignment) throw new ApiError(404, 'Assignment not found');
  res.status(200).json(new ApiResponse(200, { assignment }, 'Assignment updated'));
});

export const adminDeleteAssignment = asyncHandler(async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.assignmentId);
  res.status(200).json(new ApiResponse(200, null, 'Assignment deleted'));
});

export const adminListSubmissions = asyncHandler(async (req, res) => {
  const { status = '', courseId = '' } = req.query;
  const query = {};
  if (status) query.status = status;
  if (courseId) query.course = courseId;

  const submissions = await AssignmentSubmission.find(query)
    .populate('student', 'name email')
    .populate('course', 'title')
    .populate('assignment', 'title maxMarks milestoneStage')
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json(new ApiResponse(200, { submissions }, 'Submissions fetched'));
});
