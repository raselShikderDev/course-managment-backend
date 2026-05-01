import prisma from '../../config/prisma';
import { AppError } from '../../utils/AppError';

interface CourseInput {
  title: string;
  description?: string;
  categoryId: number;
  price?: number;
  durationHours?: number;
  lectures?: number;
  startAt?: string;
  endAt?: string;
  thumbnailPath?: string;
}

const courseInclude = {
  category: { select: { id: true, name: true } },
};

export const courseService = {
  async getAll(categoryId?: number) {
    return prisma.course.findMany({
      where: categoryId ? { categoryId } : undefined,
      include: courseInclude,
      orderBy: { createdAt: 'desc' },
    });
  },

  async getById(id: number) {
    const course = await prisma.course.findUnique({ where: { id }, include: courseInclude });
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },

  async create(data: CourseInput) {
    const catExists = await prisma.category.findUnique({ where: { id: data.categoryId } });
    if (!catExists) throw new AppError('Category not found', 404);
    return prisma.course.create({
      data: {
        ...data,
        price: data.price !== undefined ? data.price : undefined,
        startAt: data.startAt ? new Date(data.startAt) : undefined,
        endAt: data.endAt ? new Date(data.endAt) : undefined,
      },
      include: courseInclude,
    });
  },

  async update(id: number, data: Partial<CourseInput>) {
    await courseService.getById(id);
    if (data.categoryId) {
      const catExists = await prisma.category.findUnique({ where: { id: data.categoryId } });
      if (!catExists) throw new AppError('Category not found', 404);
    }
    return prisma.course.update({
      where: { id },
      data: {
        ...data,
        startAt: data.startAt ? new Date(data.startAt) : undefined,
        endAt: data.endAt ? new Date(data.endAt) : undefined,
      },
      include: courseInclude,
    });
  },

  async delete(id: number) {
    await courseService.getById(id);
    return prisma.course.delete({ where: { id } });
  },
};
