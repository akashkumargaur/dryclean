import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export const login = async (req: Request, res: Response) => {
  console.log("Hit The API", req.body);
  try {
    const result = await AuthService.login(req.body);

    if (!result) {
      return res.status(401).json({ ok: false, error: 'Invalid credentials' });
    }

    res.json({ ok: true, token: result.token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
};
