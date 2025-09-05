import prisma from '../../lib/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
  static async login(data: any): Promise<{ token: string } | null> {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      return null;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!,
      {
        expiresIn: '1d',
      });

    return { token };
  }
}