import { Router } from "express";
import { GetAnalytics } from "../../controllers/v1/analyticsController";
import { mustBeAdmin, mustBeUser } from "../../middleware/authMiddleware";

const  router:Router = Router();

router.get("/", mustBeUser, mustBeAdmin, GetAnalytics.getBasicStats);
router.get("/staff", mustBeUser, mustBeAdmin, GetAnalytics.getStaffStats);
router.get("/department", mustBeUser, mustBeAdmin, GetAnalytics.getDepartmentalStats);
router.get("/patient", mustBeUser, mustBeAdmin, GetAnalytics.getPatientStats);

export default router;