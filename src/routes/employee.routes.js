import { Router } from "express";
import { getLeaveBalance } from "../controllers/employee.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.get("/leave-balance", authMiddleware, getLeaveBalance);

export default router;