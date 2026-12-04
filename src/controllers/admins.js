import adminService from "../services/admin.js";

class Admincontroller {
    async getAllAdmins(req, res) {
        let resData = await adminService.getAllAdmins();
        return res.status(resData.status).json(resData);
    }

    async createAdmin(req, res, next) {
        let resData = await adminService.createAdmin(req);
        return res.status(resData.status).json(resData);
    }

    async updateAdmin(req, res, next) {
        let resData = await adminService.updateAdmin(req);
        return res.status(resData.status).json(resData);
    }

    async deleteAdmin(req, res, next) {
        let resData = await adminService.deleteAdmin(req);
        return res.status(resData.status).json(resData);
    }
}

const adminController = new Admincontroller();
export default adminController;