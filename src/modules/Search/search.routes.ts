import { Router } from 'express';
import { searchCustomers, searchOrders, searchInvoices, searchExpenses } from './search.controller';

const router = Router();

router.get('/customers', searchCustomers);
router.get('/orders', searchOrders);
router.get('/invoices', searchInvoices);
router.get('/expenses', searchExpenses);

export default router;