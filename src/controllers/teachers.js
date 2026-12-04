import teacherService from "../services/teachers.js";

class TeacherController {

    async getAllTeachers(req, res) {
        let resData = await teacherService.getAllTeachers(req);
        return res.status(resData.status || 200).json(resData);
    }

    async createTeacher(req, res) {
        let resData = await teacherService.createTeacher(req);
        if (resData.status === 201) {
            return res.status(resData.status).json(resData);
        }
        return res.status(resData.status || 400).json(resData);
    }

    async updateTeacher(req, res) {
        let resData = await teacherService.updateTeacher(req);
        return res.status(resData.status || 200).json(resData);
    }

    async deleteTeacher(req, res) {
        let resData = await teacherService.deleteTeacher(req);
        return res.status(resData.status || 200).json(resData);
    }
}

const teacherController = new TeacherController();
export default teacherController;