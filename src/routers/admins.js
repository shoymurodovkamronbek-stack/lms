import { Router } from "express";
import adminController from "../controllers/admins.js";
import middlewares from "../middlewares/validations.js"; // <-- O'zgartirildi ('validations' emas, 'validation')

const router = Router();

router
    .get("/api/v1/admins/all", adminController.getAllAdmins)
    .post("/api/v1/admins", middlewares.createAdmin, adminController.createAdmin)
    .put("/api/v1/admins/:id", adminController.updateAdmin)
    .delete("/api/v1/admins/:id", adminController.deleteAdmin);

export default router;