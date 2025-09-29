
import prisma from '../../lib/prisma';
import { Permission, UserRole } from '@prisma/client';

export class PermissionService {

    // Update permissions for a role
    static async updatePermissions(
        role: UserRole,
        permissions: { access: string; allowed: boolean }[]
    ) {
        const updates = [];
        for (const perm of permissions) {
            const updated = prisma.permission.updateMany({
                where: { role, access: perm.access },
                data: { allowed: perm.allowed },
            });
            updates.push(updated);
        }
        await Promise.all(updates);
        return { message: 'Permissions updated successfully' };
    }

    // Get all permissions
    static async getAllPermissions() {
        return await prisma.permission.findMany();
    }

    // Update multiple permissions at once (all roles including owner)
    static async updateMultiplePermissions(data: { role: string; access: string; allowed: boolean }[]) {
        const updated: any[] = [];

        for (const perm of data) {
            let enumRole: UserRole;

            switch (perm.role.toLowerCase()) {
                case "admin":
                    enumRole = UserRole.admin;
                    break;
                case "staff":
                    enumRole = UserRole.staff;
                    break;
                case "owner":
                    enumRole = UserRole.owner;
                    break;
                default:
                    continue; // skip unknown roles
            }

            const update = await prisma.permission.updateMany({
                where: { access: perm.access, role: enumRole },
                data: { allowed: perm.allowed },
            });
            updated.push(update);
        }

        return updated;
    }

    //  Optional: Initialize all permissions for Owner with allowed=true
    static async initializeOwnerPermissions() {
        const allPermissions = await prisma.permission.findMany();
        const ownerRole = UserRole.owner;

        const updates = allPermissions.map((p) =>
            prisma.permission.upsert({
                where: { role_access: { role: ownerRole, access: p.access } },
                update: { allowed: true },
                create: { role: ownerRole, access: p.access, allowed: true },
            })
        );

        await Promise.all(updates);
        return { message: "Owner permissions initialized with full access" };
    }
}