import { Router } from "express";
import {Register, AllLabResults, UpdateLabResult, DeleteLabResult, GetResultById, GetPatientResultById} from "../controllers/labResultController"
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";


const router:Router = Router();

/**
 * @openapi
 * /api/labResult/newLabResult:
 *   post:
 *     summary: Create a new lab result
 *     description: Records a new laboratory test result for a patient. No authentication required.
 *     tags:
 *       - Lab Results
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - lab_conducted_test_id
 *               - patient_id
 *               - ordered_by_staff_id
 *               - order_date
 *             properties:
 *               lab_conducted_test_id:
 *                 type: string
 *                 description: ID of the conducted lab test
 *                 example: "lab1234567890"
 *               patient_id:
 *                 type: string
 *                 description: ID of the patient
 *                 example: "pat1234567890"
 *               ordered_by_staff_id:
 *                 type: string
 *                 description: ID of staff who ordered the test
 *                 example: "stf1234567890"
 *               performed_by_staff_id:
 *                 type: string
 *                 description: ID of staff who performed the test
 *                 example: "stf0987654321"
 *               order_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-01-15T10:00:00Z"
 *               collection_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-01-16T08:30:00Z"
 *               result_date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-01-17T14:00:00Z"
 *               result_value:
 *                 type: string
 *                 description: Numeric or quantitative result
 *                 example: "5.6"
 *               result_text:
 *                 type: string
 *                 description: Textual result description
 *                 example: "NEGATIVE"
 *               flag:
 *                 type: string
 *                 enum: [NORMAL, ABNORMAL, CRITICAL, HIGH, LOW]
 *                 description: Result flag indicating abnormality
 *                 example: "NORMAL"
 *               reference_range:
 *                 type: string
 *                 description: Normal reference range for the test
 *                 example: "4.0-6.0"
 *               comments:
 *                 type: string
 *                 description: Additional comments or notes
 *                 example: "Patient was fasting"
 *               status:
 *                 type: string
 *                 enum: [PENDING, COMPLETED, CANCELLED, IN_PROGRESS]
 *                 default: "PENDING"
 *                 example: "COMPLETED"
 *               attachment_url:
 *                 type: string
 *                 format: uri
 *                 description: URL to attached document or image
 *                 example: "https://storage.example.com/results/result123.pdf"
 *     responses:
 *       200:
 *         description: Lab result created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Result has been created"
 *                 newResult:
 *                   type: object
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/newLabResult", Register);

/**
 * @openapi
 * /api/labResult:
 *   get:
 *     summary: Get all lab results
 *     description: Retrieves all laboratory results in the system. Requires admin privileges.
 *     tags:
 *       - Lab Results
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All lab results retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Lab Results"
 *                 allResults:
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
router.get("/", mustBeUser, mustBeAdmin, AllLabResults);

/**
 * @openapi
 * /api/labResult/{id}:
 *   get:
 *     summary: Get lab result by ID
 *     description: Retrieves a specific laboratory result by its result ID. Requires admin privileges.
 *     tags:
 *       - Lab Results
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab result ID (result_id)
 *         example: "res1234567890"
 *     responses:
 *       200:
 *         description: Lab result found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Lab Result found successfully"
 *                 allResult:
 *                   type: object
 *       400:
 *         description: Result ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab result not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", mustBeUser, mustBeAdmin, GetResultById);

/**
 * @openapi
 * /api/labResult/{id}/patient:
 *   get:
 *     summary: Get lab results by patient ID
 *     description: Retrieves all laboratory results for a specific patient with related data. Requires admin privileges.
 *     tags:
 *       - Lab Results
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *         example: "pat1234567890"
 *     responses:
 *       200:
 *         description: Patient lab results found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Patient Lab Results found successfully"
 *                 patientResults:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       lab:
 *                         type: object
 *                       patient:
 *                         type: object
 *                       ordered_by:
 *                         type: object
 *                       performed_by:
 *                         type: object
 *       400:
 *         description: Patient ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: No lab results found for this patient
 *       500:
 *         description: Internal server error
 */
router.get("/:id/patient", mustBeUser, mustBeAdmin, GetPatientResultById);

/**
 * @openapi
 * /api/labResult/{id}:
 *   put:
 *     summary: Update a lab result
 *     description: Updates an existing laboratory result. Requires admin privileges.
 *     tags:
 *       - Lab Results
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab result ID to update
 *         example: "res1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               result_value:
 *                 type: string
 *                 example: "6.2"
 *               result_text:
 *                 type: string
 *                 example: "POSITIVE"
 *               flag:
 *                 type: string
 *                 enum: [NORMAL, ABNORMAL, CRITICAL, HIGH, LOW]
 *                 example: "ABNORMAL"
 *               status:
 *                 type: string
 *                 enum: [PENDING, COMPLETED, CANCELLED, IN_PROGRESS]
 *                 example: "COMPLETED"
 *               comments:
 *                 type: string
 *                 example: "Repeat test recommended"
 *               attachment_url:
 *                 type: string
 *                 format: uri
 *                 example: "https://storage.example.com/results/updated_result123.pdf"
 *     responses:
 *       200:
 *         description: Lab result updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Lab Result updated successfully"
 *                 allResults:
 *                   type: object
 *       400:
 *         description: Result ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab result not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", mustBeUser, mustBeAdmin, UpdateLabResult);

/**
 * @openapi
 * /api/labResult/{id}:
 *   delete:
 *     summary: Delete a lab result
 *     description: Permanently removes a laboratory result from the system. Requires admin privileges.
 *     tags:
 *       - Lab Results
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab result ID to delete
 *         example: "res1234567890"
 *     responses:
 *       200:
 *         description: Lab result deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Lab Result deleted successfully"
 *                 allResult:
 *                   type: object
 *       400:
 *         description: Result ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab result not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", mustBeUser, mustBeAdmin, DeleteLabResult);

export default router