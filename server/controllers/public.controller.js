import { Course, Setting, User, Notification, Certificate, Enrollment } from '../models/index.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getLandingData = asyncHandler(async (_req, res) => {
  const [courses, settings, studentCount] = await Promise.all([
    Course.find({ status: 'published' }).sort({ createdAt: 1 }).lean(),
    Setting.findOne({ key: 'platform' }).lean(),
    User.countDocuments({ role: 'student' }),
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      {
        courses,
        testimonials: settings?.testimonials || [],
        signupMode: settings?.signupMode || 'register_with_approval',
        platformName: settings?.platformName || 'MSR Learning Portal',
        stats: {
          coursesCount: courses.length,
          studentsCount: Math.max(studentCount, 120),
          completionRate: 94,
          avgRating: 4.9,
        },
      },
      'Landing data fetched'
    )
  );
});

export const submitContactForm = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  const admin = await User.findOne({ role: 'admin' }).lean();
  if (admin) {
    await Notification.create({
      user: admin._id,
      title: `New Contact Inquiry from ${name}`,
      message: `${email}: ${message}`,
      type: 'system',
    });
  }

  res.status(200).json(
    new ApiResponse(200, null, 'Thank you for reaching out! Our team will respond shortly.')
  );
});

export const getPublicPortfolio = asyncHandler(async (req, res) => {
  const student = await User.findOne({ _id: req.params.studentId, role: 'student' })
    .select('name avatar bio college skills socialLinks xp level')
    .lean();
  if (!student) return res.status(404).json({ success: false, message: 'Portfolio not found' });

  const [certificates, enrollments] = await Promise.all([
    Certificate.find({ student: student._id, status: 'valid' }).populate('course', 'title duration').lean(),
    Enrollment.find({ student: student._id, status: { $in: ['active', 'completed'] } })
      .populate('course', 'title level')
      .lean(),
  ]);

  res.status(200).json(new ApiResponse(200, { student, certificates, enrollments }, 'Portfolio fetched'));
});
