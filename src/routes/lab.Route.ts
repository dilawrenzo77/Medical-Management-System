import { Router } from "express";
import { Register, AllLabs, LabById, DeleteLabById, UpdateLabById } from "../controllers/labControllers";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const router:Router = Router();


/**
 * @openapi
 * /api/lab/registerLab:
 *   post:
 *     summary: Register a new lab test
 *     description: Creates a new laboratory test record in the system. No authentication required.
 *     tags:
 *       - Labs
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - test_name
 *               - test_code
 *               - category
 *             properties:
 *               test_name:
 *                 type: string
 *                 description: Name of the laboratory test
 *                 example: "Complete Blood Count"
 *               test_code:
 *                 type: string
 *                 description: Unique code for the test
 *                 example: "CBC-001"
 *               category:
 *                 type: string
 *                 description: Test category/department
 *                 example: "HEMATOLOGY"
 *               specimen_type:
 *                 type: string
 *                 description: Type of specimen required
 *                 example: "Blood"
 *               normal_range:
 *                 type: string
 *                 description: Normal reference range
 *                 example: "4.5-11.0"
 *               unit_of_measure:
 *                 type: string
 *                 description: Unit of measurement
 *                 example: "g/dL"
 *               cost:
 *                 type: number
 *                 format: decimal
 *                 description: Cost of the test
 *                 example: 150.00
 *               is_active:
 *                 type: boolean
 *                 default: true
 *                 description: Whether the test is currently active
 *                 example: true
 *     responses:
 *       200:
 *         description: Lab test created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New lab report has been created"
 *                 newLab:
 *                   type: object
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/registerLab", Register);

/**
 * @openapi
 * /api/lab:
 *   get:
 *     summary: Get all lab tests
 *     description: Retrieves all laboratory tests with optional filtering by test name or category. Requires admin privileges.
 *     tags:
 *       - Labs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: test_name
 *         schema:
 *           type: string
 *         description: Filter by test name (case-insensitive partial match)
 *         example: "Blood Count"
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category (case-insensitive partial match)
 *         example: "HEMATOLOGY"
 *     responses:
 *       200:
 *         description: All lab tests retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Lab Test"
 *                 TotalLabTest:
 *                   type: integer
 *                   example: 25
 *                 allLabs:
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
router.get("/",mustBeUser,mustBeAdmin, AllLabs);

/**
 * @openapi
 * /api/lab/{id}:
 *   get:
 *     summary: Get lab test by ID
 *     description: Retrieves a specific laboratory test by its ID. Requires admin privileges.
 *     tags:
 *       - Labs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab test ID (lab_test_id)
 *         example: "lab1234567890"
 *     responses:
 *       200:
 *         description: Lab test found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific Lab test"
 *                 allLabs:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab test not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id",mustBeUser,mustBeAdmin, LabById);

/**
 * @openapi
 * /api/lab/{id}:
 *   put:
 *     summary: Update a lab test
 *     description: Updates an existing laboratory test record. Requires admin privileges.
 *     tags:
 *       - Labs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab test ID to update
 *         example: "lab1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               test_name:
 *                 type: string
 *                 example: "Complete Blood Count with Differential"
 *               test_code:
 *                 type: string
 *                 example: "CBC-002"
 *               category:
 *                 type: string
 *                 example: "HEMATOLOGY"
 *               specimen_type:
 *                 type: string
 *                 example: "Blood/Plasma"
 *               normal_range:
 *                 type: string
 *                 example: "4.0-11.0"
 *               unit_of_measure:
 *                 type: string
 *                 example: "g/dL"
 *               cost:
 *                 type: number
 *                 format: decimal
 *                 example: 175.00
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Lab test updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific Lab test record has been updated"
 *                 allLabs:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab test not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id",mustBeUser,mustBeAdmin, UpdateLabById);

/**
 * @openapi
 * /api/lab/{id}:
 *   delete:
 *     summary: Delete a lab test
 *     description: Permanently removes a laboratory test from the system. Requires admin privileges.
 *     tags:
 *       - Labs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab test ID to delete
 *         example: "lab1234567890"
 *     responses:
 *       200:
 *         description: Lab test deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific Lab test record has been deleted"
 *                 allLabs:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Lab test not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id",mustBeUser,mustBeAdmin, DeleteLabById);


export default router;