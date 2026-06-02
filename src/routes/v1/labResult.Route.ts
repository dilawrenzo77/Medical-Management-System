import { Router } from "express";
import {Register, AllLabResults, UpdateLabResult, DeleteLabResult, GetResultById, GetPatientResultById} from "../../controllers/v1/labResultController"
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";


const router:Router = Router();

router.post("/newLabResult", Register);
router.get("/", mustBeUser, mustBeAdmin, AllLabResults);
router.get("/:id", mustBeUser, mustBeAdmin, GetResultById);
router.get("/:id/patient", mustBeUser, mustBeAdmin, GetPatientResultById);
router.put("/:id", mustBeUser, mustBeAdmin, UpdateLabResult);

router.delete("/:id", mustBeUser, mustBeAdmin, DeleteLabResult);

export default router