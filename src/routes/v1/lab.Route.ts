import { Router } from "express";
import { Register, AllLabs, LabById, DeleteLabById, UpdateLabById } from "../../controllers/v1/labControllers";
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/registerLab", Register);
router.get("/",mustBeUser,mustBeAdmin, AllLabs);
router.get("/:id",mustBeUser,mustBeAdmin, LabById);
router.get("/:id",mustBeUser,mustBeAdmin, UpdateLabById);


router.get("/:id",mustBeUser,mustBeAdmin, DeleteLabById);


export default router;