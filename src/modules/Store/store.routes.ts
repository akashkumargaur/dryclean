import { Router } from 'express';
import { getStores, createStore, getStoreId, updateStore, deleteStore } from './store.controller';

const router = Router();

router.get('/', getStores);
router.get('/:id', getStoreId);
router.post('/', createStore);
router.put('/:id', updateStore);
router.delete('/:id', deleteStore);

export default router;
