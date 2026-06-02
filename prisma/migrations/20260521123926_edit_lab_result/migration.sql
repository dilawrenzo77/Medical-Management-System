/*
  Warnings:

  - A unique constraint covering the columns `[patient_id]` on the table `LabResult` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "LabResult_patient_id_key" ON "LabResult"("patient_id");
