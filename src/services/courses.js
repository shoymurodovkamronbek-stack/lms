import pool from "../config/db.js";
import {extname} from "path";
class CourseService {
    async createCourse(req) {
        const { banner, intro_video,  } = req.body;
        const { name, description,  level, price, category_id, teacher_id } = req.body;

        let banner_name = Date.now() + extname(banner.name)
        let into_name = Date.now() + extname(intro_video.name)
        await pool.query("insert into courses (name, description, level, price, category_id, teacher_id, banner, intro_video) values ($1, $2, $3, $4, $5, $6, $7, $8)", [name, description, level, price, category_id, teacher_id, banner, intro_video]);

        return {
            status: 201,
            message: "Course created!"
        }
    }
    
}