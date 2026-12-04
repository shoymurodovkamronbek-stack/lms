import { Router } from "express";
import teacherController from "../controllers/teachers.js";
import middlewares from "../middlewares/validations.js";

const router = Router();

router
    .get("/api/v1/teachers/all", teacherController.getAllTeachers) // <-- getAllTeachers ga o'zgartirildi
    .post("/api/v1/teachers", middlewares.createTeacher, teacherController.createTeacher)
    .put("/api/v1/teachers/:id", teacherController.updateTeacher)
    .delete("/api/v1/teachers/:id", teacherController.deleteTeacher);

export default router;