import { Router } from "express";
import teacherController from "../controllers/teachers.js"; // .js shart!
import validation from "../middlewares/validations.js"; // .js shart!

const router = Router();

router.get("/teachers", teacherController.getAllTeachers);
router.post("/teachers", validation.createTeacher, teacherController.createTeacher);
router.get("/teachers/:id", teacherController.getTeacherById);
router.put("/teachers/:id", teacherController.updateTeacher);
router.delete("/teachers/:id", teacherController.deleteTeacher);

export default router;