import { Router } from 'express';
import { getOrders, getOrder, createOrder, updateOrder, cancelOrder } from './orders.controller';

const router = Router();

router.get('/', getOrders);
router.get('/:id', getOrder);
router.post('/', createOrder);
router.put('/:id', updateOrder);
router.delete('/:id', cancelOrder);

export default router;