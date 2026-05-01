import prisma from '../../config/prisma';
import { hashPassword, comparePassword } from '../../utils/hash';
import { signToken } from '../../utils/jwt';
import { AppError } from '../../utils/AppError';

export const authService = {
  async register(name: string, email: string, password: string) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError('Email already in use', 409);

    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
      select: { id: true, name: true, email: true, roleId: true, isActive: true },
    });

    const token = signToken({ id: user.id, email: user.email, roleId: user.roleId });
    return { token, user };
  },

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new AppError('Invalid credentials', 401);
    if (!user.isActive) throw new AppError('Account is inactive', 403);

    const valid = await comparePassword(password, user.password);
    if (!valid) throw new AppError('Invalid credentials', 401);

    const token = signToken({ id: user.id, email: user.email, roleId: user.roleId });
    const { password: _, ...safeUser } = user;
    return { token, user: safeUser };
  },
};
