import {Router} from "express";
import { Register, Login, User, UpdateUser, AllUsers } from "../../controllers/v1/authController";
import { mustBeUser, mustBeAdmin } from "../../middleware/authMiddleware";

const router:Router = Router();

router.post("/login", Login);
router.post("/register", Register);
router.get("/user", mustBeUser, mustBeAdmin, User);
router.put("/updateUser", mustBeUser, mustBeAdmin, UpdateUser);
router.get("/allUsers", mustBeUser, mustBeAdmin, AllUsers);


export default router;