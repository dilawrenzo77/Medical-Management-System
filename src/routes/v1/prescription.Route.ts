import { Router } from "express";
import { Register, AllPrescriptions, SpecificPrescription, UpdatePrescription, DeletePrescription } from "../../controllers/v1/prescriptionController";
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/newPrescription", Register);
router.get("/",mustBeUser, mustBeAdmin, AllPrescriptions);
router.get("/:id",mustBeUser, mustBeAdmin, SpecificPrescription);
router.put("/:id",mustBeUser, mustBeAdmin, UpdatePrescription);
router.delete("/:id",mustBeUser, mustBeAdmin, DeletePrescription);



export default router;