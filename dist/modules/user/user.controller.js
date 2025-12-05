"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userControllers = void 0;
const user_service_1 = require("./user.service");
const createUser = async (req, res) => {
    try {
        const result = await user_service_1.userServices.createUser(req.body);
        res.status(200).json({
            success: true,
            message: "New Data Inserted Successfully!!",
            data: result.rows[0]
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
const getUsers = async (req, res) => {
    try {
        const result = await user_service_1.userServices.getUsers();
        res.status(200).json({
            success: true,
            message: "All users retrived successfully!!",
            data: result.rows
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            details: error
        });
    }
};
const getSingleUser = async (req, res) => {
    const id = req.params.id;
    try {
        const result = await user_service_1.userServices.getSingleUser(id);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }
        else {
            res.status(200).json({
                success: true,
                message: "Single user found",
                data: result.rows[0]
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateSingleUser = async (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    try {
        const result = await user_service_1.userServices.updateSingleUser(name, email, id);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }
        else {
            res.status(200).json({
                success: true,
                message: "User Updated successfully!!",
                data: result.rows
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteUser = async (req, res) => {
    const id = req.params.id;
    try {
        const result = await user_service_1.userServices.deleteUser(id);
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }
        else {
            res.status(200).json({
                success: true,
                message: "User Deleted successfully!!",
                data: null
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.userControllers = {
    createUser,
    getUsers,
    getSingleUser,
    updateSingleUser,
    deleteUser
};
