import {Router} from "express";

import { DeleteAdmission, GetAdmissionById, GetAllAdmissions, Register, UpdateAdmission } from "../controllers/admissionController";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const router:Router = Router();

/**
 * @openapi
 * /api/admission/registerAdmission:
 *   post:
 *     summary: Register a new patient admission
 *     description: Admits a patient to the hospital/ward. No authentication required.
 *     tags:
 *       - Admissions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patient_id
 *               - admitting_doctor_id
 *               - admission_date
 *               - admission_type
 *             properties:
 *               patient_id:
 *                 type: string
 *                 description: ID of the patient being admitted
 *                 example: "pat1234567890"
 *               admitting_doctor_id:
 *                 type: string
 *                 description: ID of the doctor admitting the patient
 *                 example: "stf1234567890"
 *               admission_date:
 *                 type: string
 *                 format: date-time
 *                 description: Date and time of admission
 *                 example: "2024-02-15T10:00:00Z"
 *               discharge_date:
 *                 type: string
 *                 format: date-time
 *                 description: Expected or actual discharge date
 *                 example: "2024-02-20T14:00:00Z"
 *               admission_type:
 *                 type: string
 *                 enum: [EMERGENCY, URGENT, ELECTIVE, OBSERVATION]
 *                 description: Type of admission
 *                 example: "EMERGENCY"
 *               room_number:
 *                 type: string
 *                 description: Room number assigned
 *                 example: "304A"
 *               bed_number:
 *                 type: string
 *                 description: Bed number assigned
 *                 example: "02"
 *               ward_name:
 *                 type: string
 *                 description: Ward name
 *                 example: "Cardiology Ward"
 *               diagnosis_at_admission:
 *                 type: string
 *                 description: Initial diagnosis upon admission
 *                 example: "Acute Myocardial Infarction"
 *               discharge_summary:
 *                 type: string
 *                 description: Summary of treatment and discharge instructions
 *                 example: "Patient responded well to treatment"
 *               discharge_condition:
 *                 type: string
 *                 enum: [STABLE, IMPROVED, UNCHANGED, DETERIORATED, EXPIRED]
 *                 description: Patient's condition at discharge
 *                 example: "IMPROVED"
 *               attending_nurse_id:
 *                 type: string
 *                 description: ID of the primary attending nurse
 *                 example: "stf0987654321"
 *               is_active:
 *                 type: boolean
 *                 default: true
 *                 description: Whether admission is currently active
 *                 example: true
 *     responses:
 *       200:
 *         description: Patient admitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An patient has been admitted"
 *                 newAdmission:
 *                   type: object
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/registerAdmission", Register);

/**
 * @openapi
 * /api/admission/{id}:
 *   get:
 *     summary: Get admission by ID
 *     description: Retrieves a specific admission record. Requires admin privileges.
 *     tags:
 *       - Admissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Admission ID
 *         example: "adm1234567890"
 *     responses:
 *       200:
 *         description: Admission found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Admission record found"
 *                 admission:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", mustBeUser, mustBeAdmin, GetAdmissionById);

/**
 * @openapi
 * /api/admission/:
 *   get:
 *     summary: Get all admissions with filters
 *     description: Retrieves all admission records with optional filtering. Requires admin privileges.
 *     tags:
 *       - Admissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: is_active
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *         example: true
 *       - in: query
 *         name: admission_type
 *         schema:
 *           type: string
 *           enum: [EMERGENCY, URGENT, ELECTIVE, OBSERVATION]
 *         description: Filter by admission type
 *         example: "EMERGENCY"
 *       - in: query
 *         name: patient_id
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *         example: "pat1234567890"
 *       - in: query
 *         name: from_date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter admissions from this date
 *         example: "2024-01-01"
 *       - in: query
 *         name: to_date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter admissions until this date
 *         example: "2024-12-31"
 *     responses:
 *       200:
 *         description: All admission records retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All admission records retrieved"
 *                 totalAdmissions:
 *                   type: integer
 *                   example: 45
 *                 admissions:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/", mustBeUser, mustBeAdmin, GetAllAdmissions);

/**
 * @openapi
 * /api/admission/{id}:
 *   put:
 *     summary: Update an admission record
 *     description: Updates an existing patient admission record. Requires admin privileges.
 *     tags:
 *       - Admissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Admission ID to update
 *         example: "adm1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patient_id:
 *                 type: string
 *                 example: "pat1234567890"
 *               admitting_doctor_id:
 *                 type: string
 *                 example: "stf0987654321"
 *               admission_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-02-15T10:00:00Z"
 *               discharge_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-02-22T15:00:00Z"
 *               admission_type:
 *                 type: string
 *                 enum: [EMERGENCY, URGENT, ELECTIVE, OBSERVATION]
 *                 example: "URGENT"
 *               room_number:
 *                 type: string
 *                 example: "312B"
 *               bed_number:
 *                 type: string
 *                 example: "05"
 *               ward_name:
 *                 type: string
 *                 example: "ICU"
 *               diagnosis_at_admission:
 *                 type: string
 *                 example: "Severe Pneumonia"
 *               discharge_summary:
 *                 type: string
 *                 example: "Discharged with antibiotics"
 *               discharge_condition:
 *                 type: string
 *                 enum: [STABLE, IMPROVED, UNCHANGED, DETERIORATED, EXPIRED]
 *                 example: "IMPROVED"
 *               attending_nurse_id:
 *                 type: string
 *                 example: "stf1111111111"
 *               is_active:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Admission record updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Admission record updated successfully"
 *                 updatedAdmission:
 *                   type: object
 *       400:
 *         description: Invalid input or admission ID required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", mustBeUser, mustBeAdmin, UpdateAdmission);

/**
 * @openapi
 * /api/admission/{id}:
 *   delete:
 *     summary: Delete an admission record
 *     description: Permanently removes an admission record from the system. Requires admin privileges.
 *     tags:
 *       - Admissions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Admission ID to delete
 *         example: "adm1234567890"
 *     responses:
 *       200:
 *         description: Admission record deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Admission record deleted successfully"
 *                 deletedAdmission:
 *                   type: object
 *       400:
 *         description: Admission ID required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal server error
 */
router.delete("/", mustBeUser, mustBeAdmin, DeleteAdmission);

export default router