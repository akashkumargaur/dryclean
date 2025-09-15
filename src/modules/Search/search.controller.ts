import { Request, Response } from 'express';
import { SearchService } from './search.service';

export const searchCustomers = async (req: Request, res: Response) => {
  console.log('Hit The Api', req.query)
  try {
    const customers = await SearchService.searchCustomers(req.query);
    res.json(customers);
    console.log(customers)
  } catch (error) {
    res.status(500).json({ message: 'Error searching customers' });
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