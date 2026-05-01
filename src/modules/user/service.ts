import prisma from '../../config/prisma';
import { AppError } from '../../utils/AppError';
import { hashPassword } from '../../utils/hash';

const safeSelect = {
  id: true,
  name: true,
  email: true,
  roleId: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
};

export const userService = {
  async getAll() {
    return prisma.user.findMany({ select: safeSelect, orderBy: { createdAt: 'desc' } });
  },

  async getById(id: number) {
    const user = await prisma.user.findUnique({ where: { id }, select: safeSelect });
    if (!user) throw new AppError('User not found', 404);
    return user;
  },

  async update(id: number, data: { name?: string; email?: string; password?: string }) {
    const updateData: Record<string, unknown> = {};
    if (data.name) updateData.name = data.name;
    if (data.email) {
      const exists = await prisma.user.findFirst({ where: { email: data.email, NOT: { id } } });
      if (exists) throw new AppError('Email already in use', 409);
      updateData.email = data.email;
    }
    if (data.password) updateData.password = await hashPassword(data.password);

    return prisma.user.update({ where: { id }, data: updateData, select: safeSelect });
  },
};
