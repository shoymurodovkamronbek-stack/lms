import pool from "../config/db.js" 

class AdminController {
    async getAllAdmins(req, res) {
        try {
            const result = await pool.query("SELECT * FROM admins")
            return res.status(200).json({
                message: "List of all admins",
                data: result.rows
            });
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    async getAdminById(req, res) {
        try {
            const { id } = req.params
            const result = await pool.query("SELECT * FROM admins WHERE id = $1", [id])

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Admin not found" })
            }

            return res.status(200).json({
                message: "Admin found",
                data: result.rows[0]
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    async createAdmin(req, res) {
        try {
            const { fullname, phone, password } = req.body
            const result = await pool.query(
                "INSERT INTO admins (fullname, phone, password, photo, status, created_at, role) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
                [fullname, phone, password, null, true, new Date(), 'admin']
            )

            return res.status(201).json({
                message: "Admin successfully created",
                data: result.rows[0]
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    async updateAdmin(req, res) {
        try {
            const { id } = req.params;
            const { fullname, phone, password } = req.body
            
            const result = await pool.query(
                "UPDATE admins SET fullname = $1, phone = $2, password = $3 WHERE id = $4 RETURNING *",
                [fullname, phone, password, id]
            )

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Admin not found" })
            }

            return res.status(200).json({
                message: "Admin successfully updated",
                data: result.rows[0]
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    async deleteAdmin(req, res) {
        try {
            const { id } = req.params
            const result = await pool.query("DELETE FROM admins WHERE id = $1 RETURNING *", [id])

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Admin not found" })
            }

            return res.status(200).json({
                message: "Admin successfully deleted",
                data: result.rows[0]
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
}

export default new AdminController();