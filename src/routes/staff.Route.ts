import { Router } from "express";
import { Register, GetStaffById, UpdateStaffById, DeleteStaffById, GetAllStaff, GetStaffAppointments } from "../controllers/staffControllers";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const router:Router = Router();

/**
 * @openapi
 * /api/staff/register:
 *   post:
 *     summary: Register a new staff member
 *     description: Creates a new staff profile for an authenticated user. Department is automatically determined by the role provided.
 *     tags:
 *       - Staff
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - DOB
 *               - gender
 *               - role
 *               - license_number
 *               - hire_date
 *               - isActive
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "John"
 *               last_name:
 *                 type: string
 *                 example: "Smith"
 *               DOB:
 *                 type: string
 *                 format: date
 *                 example: "1985-06-15"
 *               gender:
 *                 type: string
 *                 enum: [MALE, FEMALE, OTHER]
 *                 example: "MALE"
 *               role:
 *                 type: string
 *                 description: "Must match an existing department name"
 *                 example: "CARDIOLOGY"
 *               license_number:
 *                 type: string
 *                 example: "MD-12345"
 *               hire_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-10"
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Staff created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "A new Staff has been created"
 *                 newStaff:
 *                   type: object
 *       400:
 *         description: No department found for the provided role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "No department found for role: CARDIOLOGY"
 *       401:
 *         description: Authentication required
 *       500:
 *         description: Internal server error
 */
router.post("/register",mustBeUser,Register);

/**
 * @openapi
 * /api/staff/{id}:
 *   get:
 *     summary: Get staff member by ID
 *     description: Retrieves a specific staff member's details. Requires admin privileges.
 *     tags:
 *       - Staff
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Staff member ID
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Staff found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Staff found"
 *                 staff:
 *                   type: object
 *       400:
 *         description: Staff ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Staff not found
 */
router.get("/:id", mustBeUser, mustBeAdmin, GetStaffById);

/**
 * @openapi
 * /api/staff:
 *   get:
 *     summary: Get all staff members
 *     description: Retrieves all staff members with optional filtering by role and gender. Requires admin privileges.
 *     tags:
 *       - Staff
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter by staff role/department
 *         example: "CARDIOLOGY"
 *       - in: query
 *         name: gender
 *         required: false
 *         schema:
 *           type: string
 *           enum: [MALE, FEMALE, OTHER]
 *         description: Filter by gender
 *         example: "MALE"
 *     responses:
 *       200:
 *         description: All staff retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All staff retrieved"
 *                 staffNumber:
 *                   type: integer
 *                   example: 15
 *                 allStaff:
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
router.get("/", mustBeUser, mustBeAdmin, GetAllStaff);

/**
 * @openapi
 * /api/staff/update/{id}:
 *   put:
 *     summary: Update staff member by ID
 *     description: Updates a specific staff member's information. Requires admin privileges.
 *     tags:
 *       - Staff
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Staff member ID to update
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
 *                 example: "Jonathan"
 *               last_name:
 *                 type: string
 *                 example: "Smith"
 *               role:
 *                 type: string
 *                 example: "NEUROLOGY"
 *               isActive:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Staff updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Staff updated"
 *                 updatedStaff:
 *                   type: object
 *       400:
 *         description: Staff ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Staff not found
 *       500:
 *         description: Internal server error
 */
router.put("/update/:id", mustBeUser, mustBeAdmin, UpdateStaffById);

/**
 * @openapi
 * /api/staff/staffAppointments/{id}:
 *   get:
 *     summary: Get staff member's appointments
 *     description: Retrieves all appointments for a specific staff member using their user_id. Requires admin privileges.
 *     tags:
 *       - Staff
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID (not staff ID) associated with the staff member
 *         example: "user_abc123"
 *     responses:
 *       200:
 *         description: Staff appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Staff appointments retrieved"
 *                 appointments:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Staff ID is required
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/staffAppointments/:id", mustBeUser, mustBeAdmin, GetStaffAppointments);

/**
 * @openapi
 * /api/staff/delete/{id}:
 *   delete:
 *     summary: Delete staff member by ID
 *     description: Permanently removes a staff member from the system. Requires admin privileges.
 *     tags:
 *       - Staff
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Staff member ID to delete
 *         example: "cm1234567890"
 *     responses:
 *       200:
 *         description: Staff deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Staff deleted"
 *                 staff:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Staff not found
 *       500:
 *         description: Internal server error
 */
router.delete("/delete/:id", mustBeUser, mustBeAdmin, DeleteStaffById);

export default router;