import { Router } from "express";
import adminRouter from "./admins.js";
import teacherRouter from "./teachers.js";

const router = Router();

router.use(adminRouter);
router.use(teacherRouter);

export default router;