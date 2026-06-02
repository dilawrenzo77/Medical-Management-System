import { Router } from "express";
import { CreateDepartment, GetAllDepartments, UpdateDepartment } from "../controllers/departmentControllers";
import { mustBeUser, mustBeAdmin } from "../middleware/authMiddleware";

const router:Router = Router();

/**
 * @openapi
 * /api/department/createDepartment:
 *   post:
 *     summary: Create a new department
 *     description: Creates a new department in the system. Department names must be unique. Requires admin privileges.
 *     tags:
 *       - Departments
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - department_name
 *             properties:
 *               department_name:
 *                 type: string
 *                 description: Unique name of the department
 *                 example: "CARDIOLOGY"
 *               department_head:
 *                 type: string
 *                 description: Name or ID of the department head (optional)
 *                 example: "Dr. John Smith"
 *     responses:
 *       200:
 *         description: Department created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "A new Department has been created"
 *                 newDepartment:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "cm1234567890"
 *                     department_name:
 *                       type: string
 *                       example: "CARDIOLOGY"
 *                     department_head:
 *                       type: string
 *                       example: "Dr. John Smith"
 *       400:
 *         description: Department already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: "This department already exist"
 *       401:
 *         description: Authentication required - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Authentication required. Please provide a valid token."
 *       403:
 *         description: Access denied - Admin privileges required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Access denied. Admin privileges required."
 *       500:
 *         description: Internal server error
 */
router.post("/createDepartment",mustBeUser,mustBeAdmin,CreateDepartment);

/**
 * @openapi
 * /api/department:
 *   get:
 *     summary: Get all departments
 *     description: Retrieves a list of all departments in the system. Requires admin privileges.
 *     tags:
 *       - Departments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All departments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All available departments"
 *                 allDepartments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "dept1234567890"
 *                       department_name:
 *                         type: string
 *                         example: "CARDIOLOGY"
 *                       department_head:
 *                         type: string
 *                         example: "Dr. John Smith"
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Authentication required. Please provide a valid token."
 *       403:
 *         description: Access denied - Admin privileges required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Access denied. Admin privileges required."
 *       500:
 *         description: Internal server error
 */
router.get("/",mustBeUser,mustBeAdmin,GetAllDepartments);

/**
 * @openapi
 * /api/department/{id}:
 *   put:
 *     summary: Update a department
 *     description: Updates an existing department's information. Requires admin privileges.
 *     tags:
 *       - Departments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Department ID to update
 *         example: "dept1234567890"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               department_name:
 *                 type: string
 *                 description: Name of the department (must be unique)
 *                 example: "CARDIOLOGY"
 *               department_head:
 *                 type: string
 *                 description: Name or ID of the department head
 *                 example: "Dr. Jane Doe"
 *     responses:
 *       200:
 *         description: Department updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "A Department has been Updated"
 *                 updatedDepartment:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "dept1234567890"
 *                     department_name:
 *                       type: string
 *                       example: "CARDIOLOGY"
 *                     department_head:
 *                       type: string
 *                       example: "Dr. Jane Doe"
 *       400:
 *         description: Department not found with the provided ID
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: "This department doesnt exist with that ID"
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Authentication required. Please provide a valid token."
 *       403:
 *         description: Access denied - Admin privileges required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Access denied. Admin privileges required."
 *       500:
 *         description: Internal server error
 */
router.put("/:id",mustBeUser,mustBeAdmin,UpdateDepartment);

export default router;