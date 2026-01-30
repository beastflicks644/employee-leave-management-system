import { login, register } from "../controllers/auth.controller.js";
import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { getLeaveBalance } from "../controllers/employee.controller.js";
const router = Router();
//register
router.post("/register", register)
        .post("/login", login);


export default router;