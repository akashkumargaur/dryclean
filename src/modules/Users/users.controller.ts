import { Request, Response } from 'express';
import { UserService } from './users.service';
import { AuthRequest } from 'src/core/middleware/auth.middleware';

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    // users.controller.ts
    const users = await UserService.getUsers(req.user!);
    res.json(users);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users" });
  }
};


export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await UserService.getUser(req.params.id);
    res.status(201).json(user);
  } catch (error) {
    console.error("Error in getUser:", error); // 👈 Debug ke liye
    res.status(500).json({ message: 'Error getting user' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const newUser = await UserService.createUser(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error creating user' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const updatedUser = await UserService.updateUser(req.params.id, req.body);
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Error updating user' });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    await UserService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user' });
  }
};