import { Router } from 'express';
import * as controller from './accounts.controller';
import { canAccess } from '../../core/middleware/auth.middleware';
const router = Router();

// Payment routes
router.get('/payments', controller.getPayments);
router.get('/payments/:id', controller.getPayment);
router.post('/payments', controller.createPayment);
router.put('/payments/:id', controller.updatePayment);
router.delete('/payments/:id', controller.deletePayment);

// Expense routes
router.get('/expenses', controller.getExpenses);
router.get('/expenses/:id', controller.getExpense);
router.post('/expenses', controller.createExpense);
router.put('/expenses/:id', controller.updateExpense);
router.delete('/expenses/:id', controller.deleteExpense);

export default router;