import prisma from '../../config/prisma';
import { AppError } from '../../utils/AppError';

const enrollmentInclude = {
  user: { select: { id: true, name: true, email: true } },
  course: { select: { id: true, title: true, price: true } },
};

export const enrollmentService = {
  async getAll() {
    return prisma.enrollment.findMany({
      include: enrollmentInclude,
      orderBy: { createdAt: 'desc' },
    });
  },

  async getByUser(userId: number) {
    return prisma.enrollment.findMany({
      where: { userId },
      include: enrollmentInclude,
      orderBy: { createdAt: 'desc' },
    });
  },

  async enroll(userId: number, courseId: number) {
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new AppError('Course not found', 404);

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (existing) throw new AppError('Already enrolled in this course', 409);

    return prisma.enrollment.create({
      data: {
        userId,
        courseId,
        paymentDate: new Date(),
        paymentStatus: 1,
        status: 1,
      },
      include: enrollmentInclude,
    });
  },

  async getById(id: number) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id },
      include: enrollmentInclude,
    });
    if (!enrollment) throw new AppError('Enrollment not found', 404);
    return enrollment;
  },
};
