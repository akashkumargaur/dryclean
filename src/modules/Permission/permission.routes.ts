// src/routes/permissionRoutes.ts
import { Router } from 'express';
import { PermissionController } from '../Permission/permission.controller';


const router = Router();


router.get("/all", PermissionController.getAllPermissions);

// Update all permissions (all roles at once)
router.put("/update-all", PermissionController.updateAllPermissions)

export default router;
