import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function clearDatabase() {
    try {
        // पहले child tables साफ करो
        await prisma.orderItem.deleteMany({});
        await prisma.payment.deleteMany({});

        await prisma.category.deleteMany({});
        await prisma.service.deleteMany({});
        await prisma.garmentType.deleteMany({})
        // फिर orders साफ करो;
        await prisma.order.deleteMany({});

        console.log("✅ All orders, order items, and payments deleted successfully!");
    } catch (err) {
        console.error("❌ Error clearing database:", err);
    } finally {
        await prisma.$disconnect();
    }
}

clearDatabase();
