import { adminSchema, createTeacherSchema } from "../utils/validation.js";

export default {
    createAdmin: (req, res, next) => {
        const { error } = adminSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            });
        }
        return next();
    },

    createTeacher: (req, res, next) => {
        const { error } = createTeacherSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            });
        }
        return next();
    }
};