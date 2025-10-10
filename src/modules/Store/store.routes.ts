import { Router } from 'express';
import { getStores, createStore, getStoreId, updateStore, deleteStore } from './store.controller';
import { getStoreStats } from './storeStatsController';

const router = Router();

router.get('/', getStores);
router.get('/:id', getStoreId);
router.get("/:id/stats", getStoreStats);

router.post('/', createStore);
router.put('/:id', updateStore);
router.delete('/:id', deleteStore);

export default router;
