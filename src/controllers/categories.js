import pool from "../config/db.js"; 
import categoryService from "../services/categories.js";


class CategoryController {
    async getAllCategories(req, res) {
        try {
            const result = await categoryService.getAllCategories();
            return res.status(200).json({
                message: "List of all categories",
                data: result.data
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async getCategoryById(req, res) {
        try {
            const { id } = req.params;
            const result = await categoryService.getCategoryById(id);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Category not found" });
            }

            return res.status(200).json({
                message: "Category found",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async createCategory(req, res) {
        try {
            const { name } = req.body;
            
            const result = await pool.query(
                `INSERT INTO categories (name) VALUES ($1) RETURNING *`,
                [name]
            );

            return res.status(201).json({
                message: "Category successfully created",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async updateCategory(req, res) {
        try {
            const { id } = req.params;
            const { name } = req.body;

            const result = await pool.query(
                "UPDATE categories SET name = $1 WHERE id = $2 RETURNING *",
                [name, id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Category not found for update" });
            }

            return res.status(200).json({
                message: "Category successfully updated",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async deleteCategory(req, res) {
        try {
            const { id } = req.params;
            const result = await pool.query("DELETE FROM categories WHERE id = $1 RETURNING *", [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Category not found for deletion" });
            }

            return res.status(200).json({
                message: "Category successfully deleted",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}

export default new CategoryController();