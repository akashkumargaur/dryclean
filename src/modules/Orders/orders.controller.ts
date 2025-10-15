import { Request, Response } from 'express';
import { OrderService } from './orders.service';
import { AuthRequest } from '../../core/middleware/auth.middleware'

export const getOrders = async (req: AuthRequest, res: Response) => {
  // console.log("hit the apicordsr api")

  try {
    const loggedInUser = req.user;

    if (!loggedInUser) {
      return res.status(401).json({ message: "User not authorized" });
    }

    let storeId: number | null = null;

    if (loggedInUser.role === "staff") {
      storeId = loggedInUser.storeId; // staff apne store ka hi dekh sakta hai
    } else if (loggedInUser.role === "owner") {
      // owner jo store ka dashboard kholega, uska id query ya params se lena hoga
      storeId = Number(req.query.storeId || req.params.storeId);
    }

    if (!storeId) {
      return res.status(400).json({ message: "Store ID required" });
    }

    const orders = await OrderService.getOrdersByStore(storeId);

    res.json(orders);
    // console.log(orders)
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting orders" });
  }
};
// only use in companydashboard
export const getOrdersAll = async (req: Request, res: Response) => {
  // console.log(" this get store Api")
  try {
    const stores = await OrderService.getOrdersAllStores();
    res.json({ ok: true, data: stores });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, message: 'Error fetching stores' });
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
  console.log(" hit the api")
  try {
    const newOrder = await OrderService.createOrder(req.body);
    console.log(req.body)
    res.status(201).json(newOrder);
  } catch (error) {
    console.log(error)

    res.status(500).json({ message: 'Error creating order' });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  // console.log(" Hit THe Update Api")
  try {
    const updatedOrder = await OrderService.updateOrder(req.params.id, req.body);
    res.json(updatedOrder);
    // console.log(" update data", req.body)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error updating order' });
  }
};

export const cancelOrder = async (req: Request, res: Response) => {
  console.log(" Delete Api Active")
  try {
    await OrderService.cancelOrder(req.params.id);
    res.status(204).json(cancelOrder);
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error canceling order' });
  }
};