/*
  Warnings:

  - You are about to drop the column `createdd_at` on the `orders` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name,service_id,category_id]` on the table `garment_types` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `storeId` to the `customers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storeId` to the `expenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storeId` to the `orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "UserRole" ADD VALUE 'owner';

-- DropIndex
DROP INDEX "garment_types_name_service_id_key";

-- AlterTable
ALTER TABLE "customers" ADD COLUMN     "storeId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "expenses" ADD COLUMN     "storeId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "garment_types" ALTER COLUMN "price" DROP NOT NULL;

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "createdd_at",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "storeId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "storeId" INTEGER;

-- CreateTable
CREATE TABLE "Permission" (
    "id" SERIAL NOT NULL,
    "role" "UserRole" NOT NULL,
    "access" TEXT NOT NULL,
    "allowed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Permission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Store" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Store_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Permission_role_access_key" ON "Permission"("role", "access");

-- CreateIndex
CREATE UNIQUE INDEX "garment_types_name_service_id_category_id_key" ON "garment_types"("name", "service_id", "category_id");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "customers" ADD CONSTRAINT "customers_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
