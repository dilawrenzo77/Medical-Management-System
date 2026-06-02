import { Router } from "express";
import { NewAppointment, GetAllAppointments, GetSpecificAppointment, UpdateSpecificAppointment, DeleteSpecificAppointment } from "../controllers/appointmentController";
import { mustBeAdmin, mustBeUser } from "../middleware/authMiddleware";

const router:Router = Router();


/**
 * @openapi
 * /api/appointment/registerAppointment:
 *   post:
 *     summary: Create a new appointment
 *     description: Schedules a new appointment for a patient with a staff member. No authentication required.
 *     tags:
 *       - Appointments
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patient_id
 *               - staff_id
 *               - appointment_date
 *               - appointment_time
 *               - end_time
 *               - purpose
 *             properties:
 *               patient_id:
 *                 type: string
 *                 description: ID of the patient
 *                 example: "pat1234567890"
 *               staff_id:
 *                 type: string
 *                 description: ID of the staff member (doctor)
 *                 example: "stf1234567890"
 *               appointment_date:
 *                 type: string
 *                 format: date
 *                 description: Date of the appointment
 *                 example: "2024-02-15"
 *               appointment_time:
 *                 type: string
 *                 format: time
 *                 description: Start time of the appointment (24-hour format)
 *                 example: "14:30:00"
 *               end_time:
 *                 type: string
 *                 format: time
 *                 description: End time of the appointment (24-hour format)
 *                 example: "15:00:00"
 *               purpose:
 *                 type: string
 *                 description: Reason for the appointment
 *                 example: "Routine checkup"
 *               status:
 *                 type: string
 *                 enum: [SCHEDULED, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW]
 *                 default: "SCHEDULED"
 *                 description: Current status of the appointment
 *                 example: "SCHEDULED"
 *               cancellation_reason:
 *                 type: string
 *                 description: Reason for cancellation (if status is CANCELLED)
 *                 example: "Patient requested reschedule"
 *               notes:
 *                 type: string
 *                 description: Additional notes or special instructions
 *                 example: "Patient prefers morning appointments"
 *               created_by:
 *                 type: string
 *                 description: ID of staff who created the appointment
 *                 example: "stf0987654321"
 *     responses:
 *       200:
 *         description: Appointment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New appointemnet has been created"
 *                 newAppointment:
 *                   type: object
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.post("/registerAppointment", NewAppointment);

/**
 * @openapi
 * /api/appointment/allAppointments:
 *   get:
 *     summary: Get all appointments with filters
 *     description: Retrieves all appointments with optional filtering by status and date. Requires admin privileges.
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [SCHEDULED, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW]
 *         description: Filter by appointment status
 *         example: "SCHEDULED"
 *       - in: query
 *         name: appointment_date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by exact date (returns appointments for the full day)
 *         example: "2024-02-15"
 *       - in: query
 *         name: before
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter appointments before this date
 *         example: "2024-03-01"
 *       - in: query
 *         name: after
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter appointments after this date
 *         example: "2024-02-01"
 *     responses:
 *       200:
 *         description: All appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "All appointments retrieved"
 *                 allAppointments:
 *                   type: array
 *                   items:
 *                     type: object
 *                   description: Appointments sorted by appointment_date ascending
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/allAppointments",mustBeUser, mustBeAdmin, GetAllAppointments);

/**
 * @openapi
 * /api/appointment/{id}:
 *   get:
 *     summary: Get specific appointment by ID
 *     description: Retrieves a single appointment by its ID. Requires admin privileges.
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *         example: "apt1234567890"
 *     responses:
 *       200:
 *         description: Appointment found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Specific Appointment"
 *                 specificAppointment:
 *                   type: object
 *       400:
 *         description: Appointment ID is required or not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No Appointment was found with this ID"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.get("/:id",mustBeUser, mustBeAdmin, GetSpecificAppointment);

/**
 * @openapi
 * /api/appointment/{id}:
 *   put:
 *     summary: Update a specific appointment
 *     description: Updates an existing appointment's information. Requires admin privileges.
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID to update
 *         example: "apt1234567890"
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
 *               staff_id:
 *                 type: string
 *                 example: "stf0987654321"
 *               appointment_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-02-20"
 *               appointment_time:
 *                 type: string
 *                 format: time
 *                 example: "10:00:00"
 *               end_time:
 *                 type: string
 *                 format: time
 *                 example: "10:30:00"
 *               purpose:
 *                 type: string
 *                 example: "Follow-up consultation"
 *               status:
 *                 type: string
 *                 enum: [SCHEDULED, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW]
 *                 example: "CONFIRMED"
 *               cancellation_reason:
 *                 type: string
 *                 example: ""
 *               notes:
 *                 type: string
 *                 example: "Patient requested reschedule"
 *               created_by:
 *                 type: string
 *                 example: "stf1234567890"
 *     responses:
 *       200:
 *         description: Appointment updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "This Specific Appointment has been updated"
 *                 specificAppointment:
 *                   type: object
 *       400:
 *         description: Appointment ID is required or not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No Appointment was found with this ID"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       500:
 *         description: Internal server error
 */
router.put("/:id",mustBeUser, mustBeAdmin, UpdateSpecificAppointment);

/**
 * @openapi
 * /api/appointment/{id}:
 *   delete:
 *     summary: Delete a specific appointment
 *     description: Permanently removes an appointment from the system. Requires admin privileges.
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID to delete
 *         example: "apt1234567890"
 *     responses:
 *       200:
 *         description: Appointment deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "This Specific Appointment has been Deleted"
 *                 specificAppointment:
 *                   type: object
 *       400:
 *         description: Appointment ID is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "appointment ID must be provided"
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin privileges required
 *       404:
 *         description: Appointment not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id",mustBeUser, mustBeAdmin, DeleteSpecificAppointment);



export default router;