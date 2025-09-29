import { UserRole } from '@prisma/client';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../../lib/prisma';

export interface JwtPayload {
  id: string;
  role: string;
  storeId: number;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
  const bearer = req.headers.authorization;

  if (!bearer || !bearer.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  const token = bearer.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    req.user = {
      id: decoded.id,
      role: decoded.role,
      storeId: decoded.storeId, // ✅ will exist now
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized' });
  }
};


export const admin = (req: AuthRequest, res: Response, next: NextFunction) => {
  // if (req.user && req.user.role === 'admin') {
  //   next();
  // } else {s
  //   res.status(403).json({ message: 'Not authorized as an admin' });
  // }
};

export const canAccess = (access: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    try {
      const permission = await prisma.permission.findUnique({
        where: {
          role_access: {
            role: req.user.role as UserRole, // ✅ user ke role ka use
            access: access,        // ✅ jo permission check karni hai
          },
        },
      });

      if (permission?.allowed) {
        return next();
      } else {
        return res.status(403).json({ message: "Permission denied" });
      }
    } catch (err) {
      console.error("Permission check error:", err);
      return res
        .status(500)
        .json({ message: "Permission check error", error: err });
    }
  };
}