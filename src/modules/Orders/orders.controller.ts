import { Request, Response } from 'express';
import { OrderService } from './orders.service';

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await OrderService.getOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error getting orders' });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const order = await OrderService.getOrder(req.params.id);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error getting order' });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const newOrder = await OrderService.createOrder(req.body);
    res.status(201).json(newOrder);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating order' });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const updatedOrder = await OrderService.updateOrder(req.params.id, req.body);
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error updating order' });
  }
};

export const cancelOrder = async (req: Request, res: Response) => {
  try {
    await OrderService.cancelOrder(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error canceling order' });
  }
};