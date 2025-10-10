import { Request, Response } from 'express';
import { AccountsService } from './accounts.service';

export const getPayments = async (req: Request, res: Response) => {
  try {
    const payments = await AccountsService.getPayments();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Error getting payments' });
  }
};

export const getPayment = async (req: Request, res: Response) => {
  try {
    const payment = await AccountsService.getPayment(req.params.id);
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Error getting payment' });
  }
};

export const createPayment = async (req: Request, res: Response) => {
  // console.log(" this the payment Api")
  try {
    const newPayment = await AccountsService.createPayment(req.body);
    res.status(201).json(newPayment);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating payment', error });
  }
};

export const updatePayment = async (req: Request, res: Response) => {
  console.log(" Hit the Api hit")
  try {
    const updatedPayment = await AccountsService.updatePayment(req.params.id, req.body);
    res.json(updatedPayment);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error updating payment' });
  }
};

export const deletePayment = async (req: Request, res: Response) => {
  try {
    await AccountsService.deletePayment(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting payment' });
  }
};

// Expense controllers
export const getExpenses = async (req: Request, res: Response) => {
  try {
    const storeId = Number(req.query.storeId);
    if (!storeId) {
      return res.status(400).json({ message: "Store ID is required" });
    }

    const expenses = await AccountsService.getExpensesByStore(storeId); // ✅ pass storeId
    res.json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Error getting expenses" });
  }
};

export const getExpense = async (req: Request, res: Response) => {
  try {
    const expense = await AccountsService.getExpense(req.params.id);
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Error getting expense' });
  }
};

export const createExpense = async (req: Request, res: Response) => {
  console.log(" Hit Expense api ")
  try {
    const newExpense = await AccountsService.createExpense(req.body);
    console.log(req.body)
    res.status(201).json(newExpense);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Error creating expense' });
  }
};

export const updateExpense = async (req: Request, res: Response) => {
  try {
    const updatedExpense = await AccountsService.updateExpense(req.params.id, req.body);
    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: 'Error updating expense' });
  }
};

export const deleteExpense = async (req: Request, res: Response) => {
  try {
    await AccountsService.deleteExpense(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting expense' });
  }
};