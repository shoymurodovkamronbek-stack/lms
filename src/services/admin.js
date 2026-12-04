import pool from "../config/db.js";
import argon from "argon2";

class AdminServices {
    async getAllAdmins() {
        const admins = await pool.query("select id, fullname, phone, photo, status, created_at from admins");
        return {
            status: 200,
            data: admins.rows
        };
    }

    async createAdmin(req) {       
        const { fullname, phone, password } = req.body;    
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone]);

        if (existAdmin.rows.length) {
            return {
                status: 409, 
                message: "Admin already exists with this phone"
            };
        }

        const hashPassword = await argon.hash(password);
        await pool.query(
            "insert into admins(fullname, phone, password) values($1, $2, $3)", 
            [fullname, phone, hashPassword]
        );

        return {
            status: 201, 
            message: "Admin created!"
        };
    }

    async updateAdmin(req) {
        const { id } = req.params;
        const { fullname, phone, status, photo } = req.body;

        const adminCheck = await pool.query("select * from admins where id = $1", [id]);
        if (!adminCheck.rows.length) {
            return { status: 404, message: "Admin not found" };
        }

        const query = `
            update admins 
            set fullname = coalesce($1, fullname), 
                phone = coalesce($2, phone), 
                status = coalesce($3, status), 
                photo = coalesce($4, photo)
            where id = $5 
            returning *;
        `;
        
        const values = [fullname, phone, status, photo, id];
        const updated = await pool.query(query, values);

        return {
            status: 200,
            message: "Admin updated successfully",
            data: updated.rows[0]
        };
    }

    async deleteAdmin(req) {
        const { id } = req.params;
        
        const adminCheck = await pool.query("select * from admins where id = $1", [id]);
        if (!adminCheck.rows.length) {
            return { status: 404, message: "Admin not found" };
        }

        await pool.query("delete from admins where id = $1", [id]);

        return {
            status: 200,
            message: "Admin deleted successfully"
        };
    }
}

const adminService = new AdminServices();
export default adminService;