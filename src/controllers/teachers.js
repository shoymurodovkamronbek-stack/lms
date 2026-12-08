import pool from "../config/db.js"; 

class TeacherController {
    async getAllTeachers(req, res) {
        try {
            const result = await pool.query("SELECT * FROM teachers");
            return res.status(200).json({
                message: "List of all teachers",
                data: result.rows
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async getTeacherById(req, res) {
        try {
            const { id } = req.params;
            const result = await pool.query("SELECT * FROM teachers WHERE id = $1", [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Teacher not found" });
            }

            return res.status(200).json({
                message: "Teacher found",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async createTeacher(req, res) {
        try {
            const { fullname, phone, password, photo, experiences, job, site, description, facebook, telegram, instagram, linkedin, github, status, role, created_at } = req.body;
            
            const result = await pool.query(
                `INSERT INTO teachers (fullname, phone, password, photo, experiences, job, site, description, facebook, telegram, instagram, linkedin, github, status, role, created_at) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) RETURNING *`,
                [fullname, phone, password, photo, experiences, job, site, description, facebook, telegram, instagram, linkedin, github, status, role, created_at]
            );

            return res.status(201).json({
                message: "Teacher successfully created",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async updateTeacher(req, res) {
        try {
            const { id } = req.params;
            const { fullname, phone, photo, job, experiences, description } = req.body;
            
            const result = await pool.query(
                "UPDATE teachers SET fullname = $1, phone = $2, photo = $3, job = $4, experiences = $5, description = $6 WHERE id = $7 RETURNING *",
                [fullname, phone, photo, job, experiences, description, id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Teacher not found for update" });
            }

            return res.status(200).json({
                message: "Teacher successfully updated",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    async deleteTeacher(req, res) {
        try {
            const { id } = req.params;
            const result = await pool.query("DELETE FROM teachers WHERE id = $1 RETURNING *", [id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Teacher not found for deletion" });
            }

            return res.status(200).json({
                message: "Teacher successfully deleted",
                data: result.rows[0]
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}

export default new TeacherController();