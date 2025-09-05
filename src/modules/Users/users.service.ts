import prisma from '../../lib/prisma';
import { User } from '@prisma/client';
import bcrypt from 'bcrypt';

export class UserService {
  static async getUsers(): Promise<Omit<User, 'passwordHash'>[]> {
    return prisma.user.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async getUser(id: string): Promise<Omit<User, 'passwordHash'> | null> {
    return prisma.user.findUnique({
      where: { id: parseInt(id, 10) },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async createUser(data: any): Promise<Omit<User, 'passwordHash'>> {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const user = await prisma.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        passwordHash,
        role: data.role,
      },
    });

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async updateUser(id: string, data: any): Promise<Omit<User, 'passwordHash'> | null> {
    const user = await prisma.user.update({
      where: { id: parseInt(id, 10) },
      data: {
        fullName: data.fullName,
        email: data.email,
        role: data.role,
      },
    });
    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async deleteUser(id: string): Promise<User | null> {
    return prisma.user.delete({
      where: { id: parseInt(id, 10) },
    });
  }
}