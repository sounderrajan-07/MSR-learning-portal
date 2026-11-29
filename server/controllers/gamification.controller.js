import crypto from 'crypto';
import { Streak, Badge, Certificate, Progress, Course, User, Notification } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateCertificatePDF } from '../services/certificate.service.js';

const FREEZE_XP_COST = 150;

export const getGamificationSummary = asyncHandler(async (req, res) => {
  const studentId = req.user._id;
  const [streak, badges, certificates] = await Promise.all([
    Streak.findOne({ student: studentId }).lean(),
    Badge.find().lean(),
    Certificate.find({ student: studentId }).populate('course', 'title duration level').lean(),
  ]);

  const enrichedBadges = badges.map((b) => {
    const earned = b.earnedBy?.find((e) => String(e.student) === String(studentId));
    return {
      _id: b._id,
      code: b.code,
      name: b.name,
      description: b.description,
      icon: b.icon,
      category: b.category,
      xpBonus: b.xpBonus,
      earned: Boolean(earned),
      earnedAt: earned?.earnedAt || null,
    };
  });

  res.status(200).json(
    new ApiResponse(
      200,
      {
        xp: req.user.xp,
        level: req.user.level,
        streak: streak || { currentStreak: 0, longestStreak: 0, freezesAvailable: 2, activityHistory: [] },
        badges: enrichedBadges,
        certificates,
      },
      'Gamification summary fetched'
    )
  );
});

export const buyStreakFreeze = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user.xp < FREEZE_XP_COST) {
    throw new ApiError(400, `You need at least ${FREEZE_XP_COST} XP to buy a streak freeze.`);
  }

  user.xp -= FREEZE_XP_COST;
  await user.save();

  const streak = await Streak.findOneAndUpdate(
    { student: req.user._id },
    { $inc: { freezesAvailable: 1 } },
    { upsert: true, returnDocument: 'after' }
  );

  res.status(200).json(
    new ApiResponse(200, { xp: user.xp, freezesAvailable: streak.freezesAvailable }, 'Streak freeze purchased!')
  );
});

export const claimCertificate = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const [course, progress, existing] = await Promise.all([
    Course.findById(courseId).lean(),
    Progress.findOne({ student: req.user._id, course: courseId }).lean(),
    Certificate.findOne({ student: req.user._id, course: courseId }),
  ]);

  if (!course) throw new ApiError(404, 'Course not found');
  if (existing) {
    return res.status(200).json(new ApiResponse(200, { certificate: existing }, 'Certificate already issued'));
  }

  if (!progress || progress.completionPercent < 100) {
    throw new ApiError(400, 'Complete 100% of daily lessons in this course to claim your certificate.');
  }

  const verificationId = `MSR-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const certificate = await Certificate.create({
    verificationId,
    student: req.user._id,
    course: courseId,
  });

  await Badge.findOneAndUpdate(
    { code: 'COURSE_FINISHER', 'earnedBy.student': { $ne: req.user._id } },
    { $push: { earnedBy: { student: req.user._id } } }
  );

  await Notification.create({
    user: req.user._id,
    title: `Certificate Unlocked: ${course.title}`,
    message: `Verification ID: ${verificationId}`,
    type: 'badge',
    link: '/student/achievements',
  });

  res.status(201).json(new ApiResponse(201, { certificate }, 'Certificate issued!'));
});

export const verifyCertificate = asyncHandler(async (req, res) => {
  const { verificationId } = req.params;
  const cert = await Certificate.findOne({ verificationId })
    .populate('student', 'name')
    .populate('course', 'title duration level')
    .lean();

  if (!cert) throw new ApiError(404, 'Certificate not found');

  res.status(200).json(new ApiResponse(200, { certificate: cert }, 'Certificate verified'));
});

export const downloadCertificatePdf = asyncHandler(async (req, res) => {
  const { verificationId } = req.params;
  const cert = await Certificate.findOne({ verificationId, status: 'valid' })
    .populate('student', 'name')
    .populate('course', 'title')
    .lean();

  if (!cert) throw new ApiError(404, 'Valid certificate not found');

  const pdfBuffer = await generateCertificatePDF({
    studentName: cert.student?.name || 'Student',
    courseTitle: cert.course?.title || 'Technical Course',
    verificationId: cert.verificationId,
    issuedAt: cert.issuedAt,
  });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${cert.verificationId}.pdf"`);
  res.send(pdfBuffer);
});
