import { Request, Response } from 'express';
import { AdminService } from './admin.service';

export const getCoupons = async (req: Request, res: Response) => {
  try {
    const coupons = await AdminService.getCoupons();
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: 'Error getting coupons' });
  }
};

export const createCoupon = async (req: Request, res: Response) => {
  try {
    const newCoupon = await AdminService.createCoupon(req.body);
    res.status(201).json(newCoupon);
  } catch (error) {
    res.status(500).json({ message: 'Error creating coupon' });
  }
};

export const updateCoupon = async (req: Request, res: Response) => {
  try {
    const updatedCoupon = await AdminService.updateCoupon(req.params.id, req.body);
    res.json(updatedCoupon);
  } catch (error) {
    res.status(500).json({ message: 'Error updating coupon' });
  }
};

export const deleteCoupon = async (req: Request, res: Response) => {
  try {
    await AdminService.deleteCoupon(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.log(" Delete the Copune")
    res.status(500).json({ message: 'Error deleting coupon' });
  }
};

export const getActivityLogs = async (req: Request, res: Response) => {
  try {
    const activityLogs = await AdminService.getActivityLogs();
    res.json(activityLogs);
  } catch (error) {
    res.status(500).json({ message: 'Error getting activity logs' });
  }
};

export const getBusinessSummary = async (req: Request, res: Response) => {
  try {
    const summary = await AdminService.getBusinessSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Error getting business summary' });
  }
};