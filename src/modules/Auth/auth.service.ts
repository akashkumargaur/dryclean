import prisma from '../../lib/prisma';
import jwt from 'jsonwebtoken';

export class AuthService {
  static async login(data: { email: string; password: string }) {
    // 1️⃣ Find user in DB + include full store with relations
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: {
        store: {
          include: {
            customers: true,
            expenses: true,
            orders: true,
            users: true,
          },
        },
      },
    });

    console.log("User from DB:", user);

    if (!user) {
      return { ok: false, error: "Invalid email or password" };
    }

    // 2️⃣ Password check (TODO: replace with bcrypt.compare)
    const isPasswordValid = data.password;
    if (!isPasswordValid) {
      return { ok: false, error: "Invalid email or password" };
    }

    // ✅ Ensure we get storeId
    const storeId = user.storeId || (user.store ? user.store.id : null);

    // 3️⃣ Generate JWT token (keep it lightweight → don't put full store here)
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        storeId,
      },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    console.log("Logging in user:", user.id, "storeId:", storeId);

    // 4️⃣ Return full user + store (no passwordHash)
    return {
      ok: true,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        storeId,
        store: user.store, // 👈 full store with relations
      },
      token,
    };
  }
}
