import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export const login = async (req: Request, res: Response) => {
  try {
    const token = await AuthService.login(req.body);
    res.json(token);
  } catch (error) {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};