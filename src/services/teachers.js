import pool from "../config/db.js";
import argon from "argon2";
class TeacherService {
    async createTeacher(req){
        const {fullname, phone, password, experiences, job, site, description, facebook, telegram, instagram, github, linkedin} = req.body;
        const hashPassword = await argon.hash(password);
        const existTeacher = await pool.query("select * from teachers where phone=$1", [phone]);  
        if(existTeacher.rows.length){
            return {
                status: 409,
                message: "Teacher already exists with this phone"
            }
        }
        const existAdmin = await pool.query("select * from admins where phone=$1", [phone]);  
        if(existAdmin.rows.length){
            return {
                status: 409,
                message: "Teacher already exists with this phone"
            }
        }
        await pool.query("insert into teachers(fullname, phone, password, experiences, job, site, description, facebook, telegram, instagram, github, linkedin) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)", [fullname, phone, hashPassword, experiences, job, site, description, facebook, telegram, instagram, github, linkedin]);

        return {
            status: 201,
            message: "Teacher created!"
        }
    }
}

const teacherService = new TeacherService();
export default teacherService;