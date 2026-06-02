/*
  Warnings:

  - You are about to drop the column `doctor_id` on the `Appointments` table. All the data in the column will be lost.
  - Added the required column `staff_id` to the `Appointments` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Appointments" DROP COLUMN "doctor_id",
ADD COLUMN     "staff_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Appointments" ADD CONSTRAINT "Appointments_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "Staff"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
