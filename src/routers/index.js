import { Router } from "express";
import adminRouter from "./admins.js";
import teacherRouter from "./teachers.js";
import categoryRouter from "./categories.js";
import courseRouter from "./courses.js";
import express from "express";
const router = express.Router();
router.use("/api/v1", adminRouter);
router.use("/api/v1", teacherRouter);
router.use("/api/v1", categoryRouter);
router.use("/api/v1", courseRouter);

export default router;