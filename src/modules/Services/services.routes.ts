import { Router } from 'express';
import { getServices, getService, createService, updateService, deleteService, getGarmentTypes, getGarmentType, createGarmentType, updateGarmentType, deleteGarmentType } from './services.controller';

const router = Router();

// Service routes
router.get('/', getServices);
router.get('/:id', getService);
router.post('/', createService);
router.put('/:id', updateService);
router.delete('/:id', deleteService);

// GarmentType routes
router.get('/garment-types', getGarmentTypes);
router.get('/garment-types/:id', getGarmentType);
router.post('/garment-types', createGarmentType);
router.put('/garment-types/:id', updateGarmentType);
router.delete('/garment-types/:id', deleteGarmentType);

export default router;