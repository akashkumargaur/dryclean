// prisma/seed.ts
import prisma from '../src/lib/prisma';
import { UserRole } from '@prisma/client';

async function main() {
    const accesses = [
        "Create Order",
        "Delete Order",
        "Edit Order",
        "Order Payment",
        "Order Status",
        "Payment",
        "Manage Users",
        "View Reports",
        "Manage Permissions",
        "Manage Products",
        "Manage Inventory",
        "Manage Settings",
        "View Dashboard",
        "Export Data",
        "Import Data"
    ];

    const roles: UserRole[] = ["owner", "admin", "staff"];

    for (const role of roles) {
        for (const access of accesses) {
            await prisma.permission.upsert({
                where: { role_access: { role, access } },
                update: {},
                create: {
                    role,
                    access,
                    allowed:
                        role === "owner" || // owner gets all access
                        (role === "admin" ? true : false), // admin true, staff false
                },
            });
        }
    }

    console.log("✅ Permissions seeded successfully");
}

main()
    .catch(console.error)
    .then(() => prisma.$disconnect());
