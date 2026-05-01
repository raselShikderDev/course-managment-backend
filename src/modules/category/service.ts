import prisma from '../../config/prisma';
import { AppError } from '../../utils/AppError';

export const categoryService = {
  async getAll() {
    return prisma.category.findMany({ orderBy: { name: 'asc' } });
  },

  async getById(id: number) {
    const cat = await prisma.category.findUnique({ where: { id } });
    if (!cat) throw new AppError('Category not found', 404);
    return cat;
  },

  async create(name: string, description?: string) {
    return prisma.category.create({ data: { name, description } });
  },

  async update(id: number, data: { name?: string; description?: string }) {
    await categoryService.getById(id);
    return prisma.category.update({ where: { id }, data });
  },

  async delete(id: number) {
    await categoryService.getById(id);
    const courseCount = await prisma.course.count({ where: { categoryId: id } });
    if (courseCount > 0) throw new AppError('Cannot delete: category has courses', 400);
    return prisma.category.delete({ where: { id } });
  },
};
