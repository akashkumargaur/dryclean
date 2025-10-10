import { Request, Response } from 'express';
import { CustomerService } from './customers.service';

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const storeId = Number(req.query.storeId); // ✅ storeId query se le lo
    if (!storeId) return res.status(400).json({ message: "storeId is required" });

    const customers = await CustomerService.getCustomers(storeId); // ✅ pass storeId
    res.json(customers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting customers" });
  }
};

export const getCustomer = async (req: Request, res: Response) => {
  try {
    const customer = await CustomerService.getCustomer(req.params.id);
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Error getting customer' });
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  console.log(" hit this api")
  try {
    const newCustomer = await CustomerService.createCustomer(req.body);
    res.status(201).json(newCustomer);
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error creating customer' });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const updatedCustomer = await CustomerService.updateCustomer(req.params.id, req.body);
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: 'Error updating customer' });
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    await CustomerService.deleteCustomer(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting customer' });
  }
};