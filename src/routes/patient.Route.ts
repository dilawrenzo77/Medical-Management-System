import { Router } from "express";
import { Register, AllPatients, GetPatientById, UpdatePatientById, DeletePatientById, GetPatientsAppointments, GetPatientsPrescriptions} from "../controllers/patientControllers";
import {mustBeUser, mustBeAdmin} from "../middleware/authMiddleware";


const router:Router = Router();

/**
 * @openapi
 * /api/patient/patientRegistration:
 *   post:
 *     summary: Register a new patient
 *     description: Creates a new patient record. Requires a valid primary care physician ID. No authentication required for registration.
 *     tags:
 *       - Patients
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - date_of_birth
 *               - gender
 *               - primary_phone
 *               - email
 *               - primary_care_physician_id
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "Jane"
 *               last_name:
 *                 type: string
 *                 example: "Doe"
 *               date_of_birth:
 *                 type: string
 *                 format: date
 *                 example: "1990-05-15"
 *               gender:
 *                 type: string
 *                 enum: [MALE, FEMALE, OTHER]
 *                 example: "FEMALE"
 *               blood_type:
 *                 type: string
 *                 enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *                 example: "O+"
 *               marital_status:
 *                 type: string
 *                 enum: [SINGLE, MARRIED, DIVORCED, WIDOWED]
 *                 example: "MARRIED"
 *               primary_phone:
 *                 type: string
 *                 example: "+1234567890"
 *               secondary_phone:
 *                 type: string
 *                 example: "+1987654321"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "jane.doe@example.com"
 *               address_line1:
 *                 type: string
 *                 example: "123 Main Street"
 *               city:
 *                 type: string
 *                 example: "New York"
 *               state:
 *                 type: string
 *                 example: "NY"
 *               postal_code:
 *                 type: string
 *                 example: "10001"
 *               country:
 *                 type: string
 *                 example: "USA"
 *               emergency_contact_name:
 *                 type: string
 *                 example: "John Doe"
 *               emergency_contact_phone:
 *                 type: string
 *                 example: "+11234567890"
 *               insurance_provider:
 *                 type: string
 *                 example: "Blue Cross"
 *               insurance_policy_number:
 *                 type: string
 *                 example: "BC123456789"
 *               primary_care_physician_id:
 *                 type: string
 *                 description: "Staff ID of the primary care physician"
 *                 example: "cm1234567890"
 *               registration_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *     responses:
 *       200:
 *         description: Patient registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New Patient has been registered"
 *                 newPatient:
 *                   type: object
 *       400:
 *         description: Patient already registered
 *       404:
 *         description: No physician found for the patient
 *       500:
 *         description: Internal server error
 */
router.post("/patientRegistration",Register);

/**
 * @openapi
 * /api/patient/allPatients:
 *   get:
 *     summary: Get all patients with pagination and filters
 *     description: Retrieves a paginated list of patients with optional filtering. Requires admin privileges.
 *     tags:
 *       - Patients
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: last_name
 *         schema:
 *           type: string
 *         description: Filter by last name (case-insensitive partial match)
 *         example: "Doe"
 *       - in: query
 *         name: marital_status
 *         schema:
 *           type: string
 *           enum: [SINGLE, MARRIED, DIVORCED, WIDOWED]
 *         description: Filter by marital status
 *       - in: query
 *         name: blood_type
 *         schema:
 *           type: string
 *           enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *         description: Filter by blood type
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *           enum: [MALE, FEMALE, OTHER]
 *         description: Filter by gender
 *     responses:
 *       200:
 *         description: All patients retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Patients"
 *                 patients:
 *                   type: array
 *                   items:
 *                     type: object
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     totalItems:
 *                       type: integer
 *                     itemsPerPage:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPrevPage:
 *                       type: boolean
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/allPatients",mustBeUser, mustBeAdmin, AllPatients);

/**
 * @openapi
 * /api/patient/{id}:
 *   get:
 *     summary: Get patient by ID
 *     description: Retrieves a specific patient's details. Requires admin privileges.
 *     tags:
 *       - Patients
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Patient found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient found"
 *                 patient:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Patient not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", mustBeUser, mustBeAdmin, GetPatientById);

/**
 * @openapi
 * /api/patient/{id}:
 *   put:
 *     summary: Update patient by ID
 *     description: Updates a specific patient's information. Requires admin privileges.
 *     tags:
 *       - Patients
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID to update
 *         example: "cm1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "Janet"
 *               last_name:
 *                 type: string
 *                 example: "Doe"
 *               primary_phone:
 *                 type: string
 *                 example: "+15551234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "janet.doe@example.com"
 *               marital_status:
 *                 type: string
 *                 enum: [SINGLE, MARRIED, DIVORCED, WIDOWED]
 *               blood_type:
 *                 type: string
 *                 enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *     responses:
 *       200:
 *         description: Patient updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient updated"
 *                 patient:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Patient not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", mustBeUser, mustBeAdmin, UpdatePatientById);

/**
 * @openapi
 * /api/patient/appointments/{id}:
 *   get:
 *     summary: Get patient's appointments
 *     description: Retrieves all appointments for a specific patient. Requires admin privileges.
 *     tags:
 *       - Patients
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Patient's appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient's Appointments"
 *                 Appiontments:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Patient not found
 *       500:
 *         description: Internal server error
 */
router.get("/appointments/:id", mustBeUser, mustBeAdmin, GetPatientsAppointments);

/**
 * @openapi
 * /api/patient/prescriptions/{id}:
 *   get:
 *     summary: Get patient's prescriptions
 *     description: Retrieves all prescriptions for a specific patient. Requires admin privileges.
 *     tags:
 *       - Patients
 *       - Prescriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Patient's prescriptions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient's Prescriptions"
 *                 Prescriptions:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Patient not found
 *       500:
 *         description: Internal server error
 */
router.get("/prescriptions/:id", mustBeUser, mustBeAdmin, GetPatientsPrescriptions);

/**
 * @openapi
 * /api/patient/{id}:
 *   delete:
 *     summary: Delete patient by ID
 *     description: Permanently removes a patient from the system. Requires admin privileges.
 *     tags:
 *       - Patients
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID to delete
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Patient deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient deleted"
 *                 patient:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Patient not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", mustBeUser, mustBeAdmin, DeletePatientById);

export default router;