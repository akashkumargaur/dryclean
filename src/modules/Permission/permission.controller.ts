// src/controllers/PermissionController.ts
import { Request, Response } from 'express';
import { PermissionService } from '../Permission/Permission.service';
import { UserRole } from '@prisma/client';

export class PermissionController {

    // Get all permissions
    static async getAllPermissions(req: Request, res: Response) {
        try {
            const data = await PermissionService.getAllPermissions();
            res.json(data);
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Error fetching permissions", error: err });
        }
    }

    // Update multiple permissions (all roles including owner)
    static async updateAllPermissions(req: Request, res: Response) {
        try {
            const { permissions } = req.body; // [{ role, access, allowed }]
            if (!permissions || !Array.isArray(permissions))
                return res.status(400).json({ message: "Invalid payload" });

            const result = await PermissionService.updateMultiplePermissions(permissions);
            res.json(result);

        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Error updating permissions", error: err });
        }
    }

    // Optional endpoint to initialize Owner with full access
    static async initializeOwner(req: Request, res: Response) {
        try {
            const result = await PermissionService.initializeOwnerPermissions();
            res.json(result);
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Error initializing owner permissions", error: err });
        }
    }
}
