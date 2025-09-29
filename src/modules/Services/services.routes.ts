import { Router } from 'express';
import { getServices, getService, createService, updateService, deleteService, getGarmentTypes, getGarmentType, createGarmentType, updateGarmentType, deleteGarmentType, getcategeroyTypes, getcategeroyType, createCategory, updateCategory, deleteCategory } from './services.controller';
import { canAccess } from '../../core/middleware/auth.middleware';
const router = Router();

// Service routes
router.get('/', getServices);
router.post('/', createService);


// GarmentType routes
router.get('/garment-types', getGarmentTypes);
router.get('/garment-types/:id', getGarmentType);
router.post('/garment-types', createGarmentType);
router.put('/garment-types/:id', updateGarmentType);
router.delete('/garment-types/:id', deleteGarmentType);



// router.get('/:id', getService);
// router.put('/:id', updateService);
// router.delete('/:id', deleteService);


router.get("/categories", getcategeroyTypes);
router.get("/categories/:id", getcategeroyType);
router.post("/categories", createCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);



router.get('/:id', getService);
router.put('/:id', updateService);
router.delete('/:id', deleteService);
export default router;