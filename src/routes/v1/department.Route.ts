import { Router } from "express";
import { CreateDepartment,GetAllDepartments, UpdateDepartment } from "../../controllers/v1/departmentControllers";
import { mustBeAdmin,mustBeUser } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/createDepartment",mustBeUser,mustBeAdmin, CreateDepartment);
router.get("/",mustBeUser,mustBeAdmin,GetAllDepartments);
router.put("/:id",mustBeUser,mustBeAdmin,UpdateDepartment);

export default router;