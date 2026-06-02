import {Router} from "express";

import { Register, GetAdmissionById, GetAllAdmissions,  UpdateAdmission,  DeleteAdmission } from "../../controllers/v1/admissionController";
import { mustBeUser, mustBeAdmin } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/registerAdmission", Register);
router.get("/:id", mustBeUser, mustBeAdmin, GetAdmissionById);
router.get("/", mustBeUser, mustBeAdmin, GetAllAdmissions);
router.put("/:id", mustBeUser, mustBeAdmin, UpdateAdmission);
router.delete("/", mustBeUser, mustBeAdmin, DeleteAdmission);

export default router