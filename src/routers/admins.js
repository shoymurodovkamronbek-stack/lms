import { Router } from "express";
import adminController from "../controllers/admins.js"; 
import validation from "../middlewares/validations.js"; 

const router = Router();

router.get("/admins", adminController.getAllAdmins);
router.post("/admins", validation.createAdmin, adminController.createAdmin);
router.get("/admins/:id", adminController.getAdminById);
router.put("/admins/:id", adminController.updateAdmin);
router.delete("/admins/:id", adminController.deleteAdmin);

export default router;