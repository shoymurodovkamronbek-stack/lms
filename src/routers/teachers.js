import { Router } from "express";
import teacherController from "../controllers/teachers.js"; // .js shart!
import validation from "../middlewares/validations.js"; // .js shart!

const router = Router();

router.get("/api/v1/teachers", teacherController.getAllTeachers);
router.post("/api/v1/teachers", validation.createTeacher, teacherController.createTeacher);
router.get("/api/v1/teachers/:id", teacherController.getTeacherById);
router.put("/api/v1/teachers/:id", teacherController.updateTeacher);
router.delete("/api/v1/teachers/:id", teacherController.deleteTeacher);

export default router;