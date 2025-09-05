import { Router } from 'express';
import { createCoupon, getCoupons, updateCoupon, deleteCoupon, getActivityLogs, getBusinessSummary } from './admin.controller';

const router = Router();

router.get('/coupons', getCoupons);
router.post('/coupons', createCoupon);
router.put('/coupons/:id', updateCoupon);
router.delete('/coupons/:id', deleteCoupon);
router.get('/activity-logs', getActivityLogs);
router.get('/business-summary', getBusinessSummary);

export default router;