import { Router } from "express";
import { NewAppointment, GetAllAppointments, GetSpecificAppointment, UpdateSpecificAppointment, DeleteSpecificAppointment } from "../../controllers/v1/appointmentController";
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/registerAppointment", NewAppointment);
router.get("/allAppointments",mustBeUser, mustBeAdmin, GetAllAppointments);
router.get("/:id",mustBeUser, mustBeAdmin, GetSpecificAppointment);
router.put("/:id",mustBeUser, mustBeAdmin, UpdateSpecificAppointment);
router.delete("/:id",mustBeUser, mustBeAdmin, DeleteSpecificAppointment);



export default router;