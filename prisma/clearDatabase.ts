import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function clearDatabase() {
  try {
    // पहले orders के dependents हटाओ
    await prisma.orderItem.deleteMany({});
    await prisma.payment.deleteMany({});
    await prisma.order.deleteMany({});

    // फिर garment types हटाओ
    await prisma.garmentType.deleteMany({});

    // अब category और service delete कर सकते हो
    await prisma.category.deleteMany({});
    await prisma.service.deleteMany({});

    console.log("✅ Database cleared successfully!");
  } catch (err) {
    console.error("❌ Error clearing database:", err);
  } finally {
    await prisma.$disconnect();
  }
}

clearDatabase();
