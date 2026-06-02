/*
  Warnings:

  - You are about to drop the column `lab_test_id` on the `LabResult` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[lab_conducted_test_id]` on the table `LabResult` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `lab_conducted_test_id` to the `LabResult` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "LabResult" DROP CONSTRAINT "LabResult_lab_test_id_fkey";

-- DropIndex
DROP INDEX "LabResult_lab_test_id_key";

-- AlterTable
ALTER TABLE "LabResult" DROP COLUMN "lab_test_id",
ADD COLUMN     "lab_conducted_test_id" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "LabResult_lab_conducted_test_id_key" ON "LabResult"("lab_conducted_test_id");

-- AddForeignKey
ALTER TABLE "LabResult" ADD CONSTRAINT "LabResult_lab_conducted_test_id_fkey" FOREIGN KEY ("lab_conducted_test_id") REFERENCES "Lab"("lab_test_id") ON DELETE RESTRICT ON UPDATE CASCADE;
