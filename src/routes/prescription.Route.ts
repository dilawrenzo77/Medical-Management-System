import { Router } from "express";
import { Register, AllPrescriptions, SpecificPrescription, UpdatePrescription, DeletePrescription } from "../controllers/prescriptionController";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const router:Router = Router();

/**
 * @openapi
 * /api/prescription/newPrescription:
 *   post:
 *     summary: Issue a new prescription
 *     description: Creates a new prescription for a patient. No authentication required for registration.
 *     tags:
 *       - Prescriptions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patient_id
 *               - prescribed_by_staff_id
 *               - medication_name
 *               - dosage
 *               - frequency
 *               - duration_days
 *             properties:
 *               patient_id:
 *                 type: string
 *                 description: ID of the patient receiving the prescription
 *                 example: "cm1234567890"
 *               prescribed_by_staff_id:
 *                 type: string
 *                 description: ID of the staff member issuing the prescription
 *                 example: "cm0987654321"
 *               medication_name:
 *                 type: string
 *                 example: "Lisinopril"
 *               generic_name:
 *                 type: string
 *                 example: "Lisinopril"
 *               dosage:
 *                 type: string
 *                 example: "10mg"
 *               frequency:
 *                 type: string
 *                 example: "Once daily"
 *               route:
 *                 type: string
 *                 enum: [ORAL, IV, IM, SUBCUTANEOUS, TOPICAL, INHALATION]
 *                 example: "ORAL"
 *               duration_days:
 *                 type: integer
 *                 example: 30
 *               quantity:
 *                 type: integer
 *                 example: 30
 *               refills_allowed:
 *                 type: integer
 *                 default: 0
 *                 example: 2
 *               instructions:
 *                 type: string
 *                 example: "Take with food"
 *               prescription_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-02-14"
 *               pharmacy_name:
 *                 type: string
 *                 example: "CVS Pharmacy"
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, COMPLETED, CANCELLED, EXPIRED]
 *                 default: "ACTIVE"
 *                 example: "ACTIVE"
 *               filled_by_pharmacy:
 *                 type: boolean
 *                 default: false
 *                 example: false
 *     responses:
 *       200:
 *         description: Prescription issued successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mesaage:
 *                   type: string
 *                   example: "A new Prescription has been Issued"
 *                 newPrescription:
 *                   type: object
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/newPrescription", Register);

/**
 * @openapi
 * /api/prescription/:
 *   get:
 *     summary: Get all prescriptions with filters
 *     description: Retrieves all prescriptions with optional filtering by status, route, or pharmacy. Requires admin privileges.
 *     tags:
 *       - Prescriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ACTIVE, COMPLETED, CANCELLED, EXPIRED]
 *         description: Filter by prescription status
 *         example: "ACTIVE"
 *       - in: query
 *         name: route
 *         schema:
 *           type: string
 *           enum: [ORAL, IV, IM, SUBCUTANEOUS, TOPICAL, INHALATION]
 *         description: Filter by administration route (case-insensitive partial match)
 *         example: "ORAL"
 *       - in: query
 *         name: pharmacy_name
 *         schema:
 *           type: string
 *         description: Filter by pharmacy name (case-insensitive partial match)
 *         example: "CVS"
 *     responses:
 *       200:
 *         description: All prescriptions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All prescriptions"
 *                 allPrescriptions:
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
router.get("/",mustBeUser, mustBeAdmin, AllPrescriptions);

/**
 * @openapi
 * /api/prescription/{id}:
 *   get:
 *     summary: Get specific prescription by ID
 *     description: Retrieves detailed information for a single prescription. Requires admin privileges.
 *     tags:
 *       - Prescriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Prescription ID (prescription_id)
 *         example: "rx1234567890"
 *     responses:
 *       200:
 *         description: Prescription found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific prescription"
 *                 prescription:
 *                   type: object
 *       400:
 *         description: Prescription not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Prescription not found"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/:id",mustBeUser, mustBeAdmin, SpecificPrescription);

/**
 * @openapi
 * /api/prescription/{id}:
 *   put:
 *     summary: Update a prescription
 *     description: Updates an existing prescription's information. Requires admin privileges.
 *     tags:
 *       - Prescriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Prescription ID to update
 *         example: "rx1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               medication_name:
 *                 type: string
 *                 example: "Lisinopril 20mg"
 *               dosage:
 *                 type: string
 *                 example: "20mg"
 *               frequency:
 *                 type: string
 *                 example: "Twice daily"
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, COMPLETED, CANCELLED, EXPIRED]
 *                 example: "CANCELLED"
 *               refills_allowed:
 *                 type: integer
 *                 example: 1
 *               instructions:
 *                 type: string
 *                 example: "Take with water"
 *     responses:
 *       200:
 *         description: Prescription updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific prescription updated succesfully"
 *                 prescription:
 *                   type: object
 *       400:
 *         description: Prescription not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Prescription not found"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.put("/:id",mustBeUser, mustBeAdmin, UpdatePrescription);

/**
 * @openapi
 * /api/prescription/{id}:
 *   delete:
 *     summary: Delete a prescription
 *     description: Permanently removes a prescription from the system. Requires admin privileges.
 *     tags:
 *       - Prescriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Prescription ID to delete
 *         example: "rx1234567890"
 *     responses:
 *       200:
 *         description: Prescription deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific prescription deleted succesfully"
 *                 prescription:
 *                   type: object
 *       400:
 *         description: Prescription not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Prescription not found"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.delete("/:id",mustBeUser, mustBeAdmin, DeletePrescription);



export default router;