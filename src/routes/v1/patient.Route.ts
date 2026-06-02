import { Router } from "express";
import { Register, AllPatients, GetPatientById, UpdatePatientById, DeletePatientById, GetPatientsAppointments, GetPatientsPrescriptions} from "../../controllers/v1/patientControllers";
import {mustBeUser, mustBeAdmin} from "../../middleware/authMiddleware";


const router:Router = Router();

router.post("/patientRegistration",Register);
router.get("/allPatients",mustBeUser, mustBeAdmin, AllPatients);
router.get("/:id", mustBeUser, mustBeAdmin, GetPatientById);
router.put("/:id", mustBeUser, mustBeAdmin, UpdatePatientById);
router.get("/appointments/:id", mustBeUser, mustBeAdmin, GetPatientsAppointments);
router.get("/prescriptions/:id", mustBeUser, mustBeAdmin, GetPatientsPrescriptions);


router.delete("/:id", mustBeUser, mustBeAdmin, DeletePatientById);

export default router;