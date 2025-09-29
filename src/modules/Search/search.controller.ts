import { Request, Response } from 'express';
import { SearchService } from './search.service';
// import { searchCustomer as searchCustomersService } from './search.service';
import { AuthRequest } from '../../core/middleware/auth.middleware';

interface CustomerQuery {
  name?: string;
  phone?: string;
  email?: string;
}

export const searchCustomers = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const storeId = req.user.storeId;

    // Cast req.query to correct type
    const query = req.query as unknown as CustomerQuery;

    const customers = await SearchService.searchCustomers(query, storeId);
    res.json(customers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error searching customers" });
  }
};


export const searchOrders = async (req: Request, res: Response) => {
  try {
    const orders = await SearchService.searchOrders(req.query);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error searching orders' });
  }
};

export const searchInvoices = async (req: Request, res: Response) => {
  try {
    const invoices = await SearchService.searchInvoices(req.query);
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: 'Error searching invoices' });
  }
};

export const searchExpenses = async (req: Request, res: Response) => {
  try {
    const expenses = await SearchService.searchExpenses(req.query);
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Error searching expenses' });
  }
};