/*
  Warnings:

  - Added the required column `category_id` to the `garment_types` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "garment_types" ADD COLUMN     "category_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "garment_types" ADD CONSTRAINT "garment_types_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
