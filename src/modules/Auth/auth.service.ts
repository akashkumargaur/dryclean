import prisma from '../../lib/prisma';
import jwt from 'jsonwebtoken';

export class AuthService {
  static async login(data: { email: string; password: string }) {
    // 1️⃣ Find user in DB
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });
    console.log("User from DB:", user);

    if (!user) {
      return { ok: false, error: "Invalid email or password" };
    }

    // 2️⃣ Check password (plain text for now)
    const isPasswordValid = data.password === user.passwordHash;
    if (!isPasswordValid) {
      return { ok: false, error: "Invalid email or password" };
    }

    // 3️⃣ Generate JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1d' }
    );

    // 4️⃣ Return user info + token
    return {
      ok: true,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }
}
