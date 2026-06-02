/*
  Warnings:

  - A unique constraint covering the columns `[patient_id]` on the table `Appointments` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[doctor_id]` on the table `Appointments` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Appointments_patient_id_key" ON "Appointments"("patient_id");

-- CreateIndex
CREATE UNIQUE INDEX "Appointments_doctor_id_key" ON "Appointments"("doctor_id");
