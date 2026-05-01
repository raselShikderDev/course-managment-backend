import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Admin user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cms.dev' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@cms.dev',
      password: hashedPassword,
      roleId: 1,
      isActive: true,
    },
  });

  // Student user
  const student = await prisma.user.upsert({
    where: { email: 'student@cms.dev' },
    update: {},
    create: {
      name: 'Jane Student',
      email: 'student@cms.dev',
      password: hashedPassword,
      roleId: 3,
      isActive: true,
    },
  });

  // Categories
  const webDev = await prisma.category.upsert({
    where: { name: 'Web Development' },
    update: {},
    create: { name: 'Web Development', description: 'Frontend and backend web technologies' },
  });

  const dataSci = await prisma.category.upsert({
    where: { name: 'Data Science' },
    update: {},
    create: { name: 'Data Science', description: 'Machine learning and analytics' },
  });

  const design = await prisma.category.upsert({
    where: { name: 'UI/UX Design' },
    update: {},
    create: { name: 'UI/UX Design', description: 'Product design and prototyping' },
  });

  // Courses
  const course1 = await prisma.course.create({
    data: {
      title: 'React & TypeScript Masterclass',
      description: 'Build production-grade apps with React 18 and TypeScript.',
      categoryId: webDev.id,
      price: 49.99,
      durationHours: 24,
      lectures: 120,
      startAt: new Date('2025-06-01'),
      endAt: new Date('2025-09-01'),
    },
  });

  const course2 = await prisma.course.create({
    data: {
      title: 'Python for Data Science',
      description: 'Learn pandas, numpy, matplotlib and scikit-learn.',
      categoryId: dataSci.id,
      price: 39.99,
      durationHours: 18,
      lectures: 90,
    },
  });

  await prisma.course.create({
    data: {
      title: 'Figma for Beginners',
      description: 'Master Figma from scratch and build stunning UI prototypes.',
      categoryId: design.id,
      price: 29.99,
      durationHours: 10,
      lectures: 48,
    },
  });

  // Enrollment
  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student.id, courseId: course1.id } },
    update: {},
    create: {
      userId: student.id,
      courseId: course1.id,
      paymentDate: new Date(),
      paymentStatus: 1,
      status: 1,
    },
  });

  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student.id, courseId: course2.id } },
    update: {},
    create: {
      userId: student.id,
      courseId: course2.id,
      paymentDate: new Date(),
      paymentStatus: 1,
      status: 0,
    },
  });

  console.log('✅ Seed complete');
  console.log('   Admin:   admin@cms.dev   / password123');
  console.log('   Student: student@cms.dev / password123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
