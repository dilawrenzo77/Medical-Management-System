import { Router } from "express";
import { Register, GetStaffById, UpdateStaffById, DeleteStaffById, GetAllStaff, GetStaffAppointments } from "../../controllers/v1/staffControllers";
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/register",mustBeUser,Register);
router.get("/:id", mustBeUser, mustBeAdmin, GetStaffById);
router.get("/", mustBeUser, mustBeAdmin, GetAllStaff);
router.put("/update/:id", mustBeUser, mustBeAdmin, UpdateStaffById);
router.get("/staffAppointments/:id", mustBeUser, mustBeAdmin, GetStaffAppointments);
router.delete("/delete/:id", mustBeUser, mustBeAdmin, DeleteStaffById);

export default router;