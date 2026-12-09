import pool from "../config/db.js";
class CategoryService {
    async getAllCategories() {
        const categories = await pool.query("select id, name from categories");
        return {
            status: 200,
            data: categories.rows
        };
    }
    async createCategory(req){
        const {name} = req.body;
        const existCategory = await pool.query("select * from categories where name=$1", [name]);  
        if(existCategory.rows.length){
            return {
                status: 409,
                message: "Category already exists with this name"
            }
        }
        await pool.query("insert into categories (name) values ($1)", [name]);

        return {
            status: 201,
            message: "Category created!"
        }
            }
        }

const categoryService = new CategoryService();
export default categoryService;