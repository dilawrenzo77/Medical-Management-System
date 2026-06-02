import { Router } from "express";
import { GetAnalytics } from "../controllers/analyticsController";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const  router:Router = Router();

/**
 * @openapi
 * /api/analytics/:
 *   get:
 *     summary: Get basic system statistics
 *     description: Returns high-level counts of patients, staff, users, departments, admissions, and appointments. Requires admin privileges.
 *     tags:
 *       - Analytics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Basic statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Basic analytic data"
 *                 analytics:
 *                   type: object
 *                   properties:
 *                     Total_patients_registered:
 *                       type: integer
 *                       example: 1250
 *                     Total_registered_staff:
 *                       type: integer
 *                       example: 85
 *                     Total_registered_users:
 *                       type: integer
 *                       example: 1335
 *                     Total_registered_departments:
 *                       type: integer
 *                       example: 12
 *                     Total_admissions:
 *                       type: integer
 *                       example: 342
 *                     Total_Appointments:
 *                       type: integer
 *                       example: 2876
 *       400:
 *         description: Error loading basic stats
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "error Loading Basic stats"
 *                 error:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/", mustBeUser, mustBeAdmin, GetAnalytics.getBasicStats);

/**
 * @openapi
 * /api/analytics/staff:
 *   get:
 *     summary: Get staff statistics
 *     description: Returns staff demographics including gender distribution and active status. Requires admin privileges.
 *     tags:
 *       - Analytics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Staff statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Staff analytic data"
 *                 analytics:
 *                   type: object
 *                   properties:
 *                     Total_Male_Staff:
 *                       type: integer
 *                       example: 45
 *                     Total_Female_Staff:
 *                       type: integer
 *                       example: 40
 *                     Total_Active_staff:
 *                       type: integer
 *                       example: 78
 *       400:
 *         description: Error loading staff analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "error loading staff analytics"
 *                 error:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/staff", mustBeUser, mustBeAdmin, GetAnalytics.getStaffStats);

/**
 * @openapi
 * /api/analytics/department:
 *   get:
 *     summary: Get department statistics
 *     description: Returns department counts and staff distribution per department. Requires admin privileges.
 *     tags:
 *       - Analytics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Department statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Departmental analytic data"
 *                 analytics:
 *                   type: object
 *                   properties:
 *                     Total_Departments:
 *                       type: integer
 *                       example: 12
 *                     Number_of_Staff_Per_Department:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           department_name:
 *                             type: string
 *                             example: "CARDIOLOGY"
 *                           _count:
 *                             type: object
 *                             properties:
 *                               staff:
 *                                 type: integer
 *                                 example: 8
 *       400:
 *         description: Error loading department analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "error loading Departmental analytics"
 *                 error:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/department", mustBeUser, mustBeAdmin, GetAnalytics.getDepartmentalStats);

/**
 * @openapi
 * /api/analytics/patient:
 *   get:
 *     summary: Get patient statistics
 *     description: Returns patient demographics including blood type distribution and most common blood type. Requires admin privileges.
 *     tags:
 *       - Analytics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Patient statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All Patient analytic data"
 *                 analytics:
 *                   type: object
 *                   properties:
 *                     Total_patients:
 *                       type: integer
 *                       example: 1250
 *                     No_of_patients_per_blood_type:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           blood_type:
 *                             type: string
 *                             enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *                             example: "O+"
 *                           count:
 *                             type: integer
 *                             example: 425
 *                           percentage:
 *                             type: string
 *                             example: "34.00"
 *                     Highest_blood_type:
 *                       type: object
 *                       properties:
 *                         blood_type:
 *                           type: string
 *                           example: "O+"
 *                         count:
 *                           type: integer
 *                           example: 425
 *                         percentage:
 *                           type: string
 *                           example: "34.00"
 *       400:
 *         description: Error loading patient analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "error loading Patient analytics"
 *                 error:
 *                   type: object
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/patient", mustBeUser, mustBeAdmin, GetAnalytics.getPatientStats);

export default router;