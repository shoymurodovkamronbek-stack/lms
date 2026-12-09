import { Router } from "express";
import categoryController from "../controllers/categories.js"; 
import validation from "../middlewares/validations.js"; 

const router = Router();

router.get("/api/v1/categories", categoryController.getAllCategories);
router.post("/api/v1/categories", categoryController.createCategory);
router.get("/api/v1/categories/:id", categoryController.getCategoryById);
// router.put("/api/v1/categories/:id", categoryController.updateCategory);
// router.delete("/api/v1/categories/:id", categoryController.deleteCategory);

export default router;