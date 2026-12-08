import { Router } from "express";
import adminController from "../controllers/admins.js"; // .js shart!
import validation from "../middlewares/validations.js"; // .js shart!

const router = Router();

router.get("/api/v1/admins", adminController.getAllAdmins);
router.post("/api/v1/admins", validation.createAdmin, adminController.createAdmin);
router.get("/api/v1/admins/:id", adminController.getAdminById);
router.put("/api/v1/admins/:id", adminController.updateAdmin);
router.delete("/api/v1/admins/:id", adminController.deleteAdmin);

export default router;