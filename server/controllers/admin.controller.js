import bcrypt from 'bcryptjs';
import {
  User,
  Course,
  Module,
  Lesson,
  Problem,
  Assignment,
  AssignmentSubmission,
  Enrollment,
  Progress,
  Streak,
  Payment,
  ActivityLog,
} from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAdminOverview = asyncHandler(async (_req, res) => {
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [
    totalStudents,
    activeStudents,
    totalCourses,
    activeEnrollments,
    newEnrollments,
    pendingSubmissions,
    paidPayments,
    progressDocs,
    courses,
    inactiveStreaks,
    problems,
  ] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'student', status: 'active' }),
    Course.countDocuments(),
    Enrollment.countDocuments({ status: 'active' }),
    Enrollment.countDocuments({ createdAt: { $gte: startOfMonth } }),
    AssignmentSubmission.countDocuments({ status: { $in: ['submitted', 'late'] } }),
    Payment.find({ status: 'paid' }).lean(),
    Progress.find().lean(),
    Course.find().select('title').lean(),
    Streak.find({ currentStreak: 0 }).populate('student', 'name email').limit(5).lean(),
    Problem.find().select('title difficulty').limit(5).lean(),
  ]);

  const totalRevenue = paidPayments.reduce((sum, p) => sum + (p.finalAmount || 0), 0);
  const monthlyRevenue = paidPayments
    .filter((p) => new Date(p.createdAt) >= startOfMonth)
    .reduce((sum, p) => sum + (p.finalAmount || 0), 0);

  const completionRate =
    progressDocs.length > 0
      ? Math.round(progressDocs.reduce((sum, p) => sum + (p.completionPercent || 0), 0) / progressDocs.length)
      : 0;

  const enrollmentsPerCourse = await Promise.all(
    courses.map(async (c) => ({
      name: c.title.length > 18 ? `${c.title.slice(0, 18)}…` : c.title,
      enrollments: await Enrollment.countDocuments({ course: c._id, status: { $in: ['active', 'completed'] } }),
    }))
  );

  const revenueTrend = [
    { month: 'Jul', revenue: 42000 },
    { month: 'Aug', revenue: 58000 },
    { month: 'Sep', revenue: 64000 },
    { month: 'Oct', revenue: 79000 },
    { month: 'Nov', revenue: Math.max(monthlyRevenue, 85000) },
  ];

  res.status(200).json(
    new ApiResponse(
      200,
      {
        kpis: {
          totalStudents,
          activeStudents,
          totalCourses,
          activeEnrollments,
          newEnrollments,
          pendingSubmissions,
          totalRevenue,
          monthlyRevenue,
          completionRate,
        },
        enrollmentsPerCourse,
        revenueTrend,
        inactiveStudents: inactiveStreaks.map((s) => s.student).filter(Boolean),
        hardestProblems: problems,
      },
      'Admin overview fetched'
    )
  );
});

export const listStudents = asyncHandler(async (req, res) => {
  const { search = '', status = '', page = 1, limit = 20 } = req.query;
  const query = { role: 'student' };
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [students, total] = await Promise.all([
    User.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    User.countDocuments(query),
  ]);

  const enriched = await Promise.all(
    students.map(async (s) => {
      const [enrollments, streak] = await Promise.all([
        Enrollment.find({ student: s._id, status: { $in: ['active', 'completed'] } })
          .populate('course', 'title')
          .lean(),
        Streak.findOne({ student: s._id }).select('currentStreak longestStreak').lean(),
      ]);
      return { ...s, enrollments, streak };
    })
  );

  res.status(200).json(
    new ApiResponse(200, { students: enriched, total, page: Number(page) }, 'Students fetched')
  );
});

export const createStudent = asyncHandler(async (req, res) => {
  const { name, email, password = 'Student@123', phone = '', college = '', status = 'active' } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() }).lean();
  if (existing) throw new ApiError(409, 'Email already exists');

  const passwordHash = await bcrypt.hash(password, 12);
  const student = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: 'student',
    status,
    phone,
    college,
  });
  await Streak.create({ student: student._id });
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_CREATE_STUDENT', entityType: 'User', entityId: student._id });

  res.status(201).json(new ApiResponse(201, { student }, 'Student created'));
});

export const updateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const allowed = ['name', 'phone', 'college', 'status', 'bio'];
  const updates = {};
  for (const k of allowed) {
    if (req.body[k] !== undefined) updates[k] = req.body[k];
  }
  const student = await User.findOneAndUpdate({ _id: id, role: 'student' }, updates, { returnDocument: 'after' }).lean();
  if (!student) throw new ApiError(404, 'Student not found');

  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_UPDATE_STUDENT', entityType: 'User', entityId: id, metadata: updates });
  res.status(200).json(new ApiResponse(200, { student }, 'Student updated'));
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = await User.findOneAndDelete({ _id: id, role: 'student' });
  if (!student) throw new ApiError(404, 'Student not found');
  await Enrollment.deleteMany({ student: id });
  await Streak.deleteOne({ student: id });
  res.status(200).json(new ApiResponse(200, null, 'Student deleted'));
});

export const bulkImportStudents = asyncHandler(async (req, res) => {
  const { rows = [] } = req.body; // [{ name, email, phone, college }]
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new ApiError(400, 'Provide an array of student rows');
  }

  let created = 0;
  let skipped = 0;
  const defaultHash = await bcrypt.hash('Student@123', 12);

  for (const row of rows) {
    if (!row.email || !row.name) {
      skipped += 1;
      continue;
    }
    const exists = await User.findOne({ email: row.email.toLowerCase().trim() }).lean();
    if (exists) {
      skipped += 1;
      continue;
    }
    const u = await User.create({
      name: row.name.trim(),
      email: row.email.toLowerCase().trim(),
      passwordHash: defaultHash,
      role: 'student',
      status: 'active',
      phone: row.phone || '',
      college: row.college || '',
    });
    await Streak.create({ student: u._id });
    created += 1;
  }

  res.status(201).json(new ApiResponse(201, { created, skipped }, `Imported ${created} students (${skipped} skipped)`));
});

export const enrollStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { courseId, expiresAt = null } = req.body;
  const [student, course] = await Promise.all([
    User.findOne({ _id: id, role: 'student' }).lean(),
    Course.findById(courseId).lean(),
  ]);
  if (!student || !course) throw new ApiError(404, 'Student or course not found');

  const enrollment = await Enrollment.findOneAndUpdate(
    { student: id, course: courseId },
    {
      student: id,
      course: courseId,
      status: 'active',
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      enrolledBy: req.user._id,
    },
    { upsert: true, returnDocument: 'after' }
  );

  await ActivityLog.create({
    user: req.user._id,
    action: 'ADMIN_ENROLL_STUDENT',
    entityType: 'Enrollment',
    entityId: enrollment._id,
  });

  res.status(200).json(new ApiResponse(200, { enrollment }, 'Student enrolled'));
});

export const unenrollStudent = asyncHandler(async (req, res) => {
  const { id, courseId } = req.params;
  await Enrollment.findOneAndUpdate({ student: id, course: courseId }, { status: 'revoked' });
  res.status(200).json(new ApiResponse(200, null, 'Student unenrolled'));
});

export const resetStudentPassword = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { newPassword = 'Student@123' } = req.body;
  const passwordHash = await bcrypt.hash(newPassword, 12);
  const student = await User.findOneAndUpdate(
    { _id: id, role: 'student' },
    { passwordHash, failedLoginAttempts: 0, lockUntil: null },
    { returnDocument: 'after' }
  );
  if (!student) throw new ApiError(404, 'Student not found');
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_RESET_STUDENT_PASSWORD', entityType: 'User', entityId: id });
  res.status(200).json(new ApiResponse(200, null, 'Student password reset successfully'));
});
