/*
  Warnings:

  - Added the required column `primary_care_physician_name` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "primary_care_physician_name" TEXT NOT NULL;
