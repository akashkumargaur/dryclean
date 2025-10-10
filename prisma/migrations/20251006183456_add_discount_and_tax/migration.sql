/*
  Warnings:

  - You are about to drop the column `max_discount_amount` on the `coupons` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "coupons" DROP COLUMN "max_discount_amount",
ADD COLUMN     "max_discount_amoun" DECIMAL(65,30);

-- AlterTable
ALTER TABLE "orders" ADD COLUMN     "discount" DECIMAL(65,30) DEFAULT 0,
ADD COLUMN     "tax" DECIMAL(65,30) DEFAULT 0;
