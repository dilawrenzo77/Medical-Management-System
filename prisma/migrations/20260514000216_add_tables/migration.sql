-- CreateEnum
CREATE TYPE "Role" AS ENUM ('DOCTOR', 'NURSE', 'PHARMACIST', 'RECEPTIONIST', 'TECHCNICIAN');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "MaritalStatus" AS ENUM ('SINGLE', 'MARRIED', 'OTHER');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('SCHEDULED', 'COMPLETED', 'CANCELLED', 'NOSHOW');

-- CreateEnum
CREATE TYPE "AdmissionsType" AS ENUM ('EMERGENCY', 'ELECTIVE', 'URGENT', 'NEWBORN');

-- CreateEnum
CREATE TYPE "Condition" AS ENUM ('RECOVERED', 'STABLE', 'TRANSFERRED', 'DECEASED');

-- CreateEnum
CREATE TYPE "LabFlag" AS ENUM ('NORMAL', 'ABNORMAL', 'CRITICAL', 'PANIC');

-- CreateEnum
CREATE TYPE "LabStatus" AS ENUM ('ORDERED', 'COLLECTED', 'PROCESSING', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PrescriptionStatus" AS ENUM ('COMPLETED', 'ACTIVE', 'EXPIRED', 'CANCELLED');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Staff" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "DOB" DATE NOT NULL,
    "gender" "Gender" NOT NULL,
    "role" "Role" NOT NULL,
    "license_number" INTEGER NOT NULL,
    "department_id" TEXT NOT NULL,
    "hire_date" DATE NOT NULL,
    "isActive" BOOLEAN NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Department" (
    "id" TEXT NOT NULL,
    "department_name" "Role" NOT NULL,
    "department_head" TEXT,

    CONSTRAINT "Department_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient" (
    "id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "date_of_birth" DATE NOT NULL,
    "gender" "Gender" NOT NULL,
    "blood_type" TEXT NOT NULL,
    "marital_status" "MaritalStatus" NOT NULL,
    "primary_phone" TEXT NOT NULL,
    "secondary_phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "address_line1" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "postal_code" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "emergency_contact_name" TEXT NOT NULL,
    "emergency_contact_phone" TEXT NOT NULL,
    "insurance_provider" TEXT,
    "insurance_policy_number" TEXT,
    "primary_care_physician_id" TEXT NOT NULL,
    "registration_date" DATE NOT NULL,

    CONSTRAINT "Patient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Appointments" (
    "id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "doctor_id" TEXT NOT NULL,
    "appointment_date" DATE NOT NULL,
    "appointment_time" TIME NOT NULL,
    "end_time" TIME NOT NULL,
    "purpose" TEXT NOT NULL,
    "status" "Status" NOT NULL,
    "cancellation_reason" TEXT NOT NULL,
    "notes" TEXT NOT NULL,
    "created_by" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Appointments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admissions" (
    "admission_id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "admitting_doctor_id" TEXT NOT NULL,
    "admission_date" DATE NOT NULL,
    "discharge_date" DATE NOT NULL,
    "admission_type" "AdmissionsType" NOT NULL,
    "room_number" INTEGER NOT NULL,
    "bed_number" INTEGER NOT NULL,
    "ward_name" TEXT NOT NULL,
    "diagnosis_at_admission" TEXT NOT NULL,
    "discharge_summary" TEXT NOT NULL,
    "discharge_condition" "Condition" NOT NULL,
    "attending_nurse_id" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL,

    CONSTRAINT "Admissions_pkey" PRIMARY KEY ("admission_id")
);

-- CreateTable
CREATE TABLE "Lab" (
    "lab_test_id" TEXT NOT NULL,
    "test_name" TEXT NOT NULL,
    "test_code" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "specimen_type" TEXT NOT NULL,
    "normal_range" TEXT NOT NULL,
    "unit_of_measure" TEXT NOT NULL,
    "cost" INTEGER NOT NULL,
    "is_active" BOOLEAN NOT NULL,

    CONSTRAINT "Lab_pkey" PRIMARY KEY ("lab_test_id")
);

-- CreateTable
CREATE TABLE "LabResult" (
    "result_id" TEXT NOT NULL,
    "lab_test_id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "ordered_by_staff_id" TEXT NOT NULL,
    "performed_by_staff_id" TEXT NOT NULL,
    "order_date" DATE NOT NULL,
    "collection_date" DATE NOT NULL,
    "result_date" DATE NOT NULL,
    "result_value" INTEGER NOT NULL,
    "result_text" TEXT NOT NULL,
    "flag" "LabFlag" NOT NULL,
    "reference_range" TEXT NOT NULL,
    "comments" TEXT NOT NULL,
    "status" "LabStatus" NOT NULL,
    "attachment_url" TEXT NOT NULL,

    CONSTRAINT "LabResult_pkey" PRIMARY KEY ("result_id")
);

-- CreateTable
CREATE TABLE "Prescription" (
    "prescription_id" TEXT NOT NULL,
    "patient_id" TEXT NOT NULL,
    "prescribed_by_staff_id" TEXT NOT NULL,
    "medication_name" TEXT NOT NULL,
    "generic_name" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "frequency" TEXT NOT NULL,
    "route" TEXT NOT NULL,
    "duration_days" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "refills_allowed" INTEGER NOT NULL,
    "instructions" TEXT NOT NULL,
    "prescription_date" DATE NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "pharmacy_name" TEXT NOT NULL,
    "status" "PrescriptionStatus" NOT NULL,
    "filled_by_pharmacy" TEXT NOT NULL,

    CONSTRAINT "Prescription_pkey" PRIMARY KEY ("prescription_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_user_id_key" ON "Staff"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_license_number_key" ON "Staff"("license_number");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_department_id_key" ON "Staff"("department_id");

-- CreateIndex
CREATE UNIQUE INDEX "Department_department_name_key" ON "Department"("department_name");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Admissions_patient_id_key" ON "Admissions"("patient_id");

-- CreateIndex
CREATE UNIQUE INDEX "LabResult_lab_test_id_key" ON "LabResult"("lab_test_id");

-- CreateIndex
CREATE UNIQUE INDEX "LabResult_ordered_by_staff_id_key" ON "LabResult"("ordered_by_staff_id");

-- CreateIndex
CREATE UNIQUE INDEX "LabResult_performed_by_staff_id_key" ON "LabResult"("performed_by_staff_id");

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "Department"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointments" ADD CONSTRAINT "Appointments_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Admissions" ADD CONSTRAINT "Admissions_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabResult" ADD CONSTRAINT "LabResult_lab_test_id_fkey" FOREIGN KEY ("lab_test_id") REFERENCES "Lab"("lab_test_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabResult" ADD CONSTRAINT "LabResult_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabResult" ADD CONSTRAINT "LabResult_ordered_by_staff_id_fkey" FOREIGN KEY ("ordered_by_staff_id") REFERENCES "Staff"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabResult" ADD CONSTRAINT "LabResult_performed_by_staff_id_fkey" FOREIGN KEY ("performed_by_staff_id") REFERENCES "Staff"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_prescribed_by_staff_id_fkey" FOREIGN KEY ("prescribed_by_staff_id") REFERENCES "Staff"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
