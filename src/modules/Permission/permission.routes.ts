// src/routes/permissionRoutes.ts
import { Router } from 'express';
import { PermissionController } from '../Permission/permission.controller';


const router = Router();

// Get role permissions
// router.get('/:role', PermissionController.getPermissions);
// // Postt Permission

// router.post('/', PermissionController.createPermissions);

// // Update role permissions
// router.put('/:role', PermissionController.updatePermissions);
// Get all permissions (all roles)
router.get("/all", PermissionController.getAllPermissions);

// Update all permissions (all roles at once)
router.put("/update-all", PermissionController.updateAllPermissions)

export default router;
