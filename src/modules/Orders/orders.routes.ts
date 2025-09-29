import { Router } from 'express';
import { getOrders, getOrder, createOrder, updateOrder, cancelOrder, getOrdersAll } from './orders.controller';
import { canAccess } from '../../core/middleware/auth.middleware';
const router = Router();

router.get('/', getOrders);
router.get('/owner', getOrdersAll)
router.get('/:id', getOrder);
router.post('/', createOrder);
router.put('/:id', updateOrder);
router.delete('/:id', cancelOrder);
// router.get('/owner', getOrdersAll)



export default router;