"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserById = exports.updateUser = exports.getUserInfoById = exports.getAllUsers = exports.createNewUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const index_1 = __importDefault(require("../models/index"));
const salt = bcryptjs_1.default.genSaltSync(10);
// Hash password
const hashUserPassword = async (password) => {
    try {
        const hashPassword = await bcryptjs_1.default.hash(password, salt);
        return hashPassword;
    }
    catch (e) {
        throw e;
    }
};
// Tạo user mới
const createNewUser = async (data) => {
    try {
        const hashPassword = await hashUserPassword(data.password);
        await index_1.default.User.create({
            email: data.email,
            password: hashPassword,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender === "1" || data.gender === true,
            roleId: data.roleId,
            positionId: data.positionId,
            image: data.image || null,
        });
        return "OK, create a new user successfully";
    }
    catch (e) {
        throw e;
    }
};
exports.createNewUser = createNewUser;
// Lấy tất cả users
const getAllUsers = async () => {
    try {
        const users = await index_1.default.User.findAll({ raw: true });
        return users;
    }
    catch (e) {
        throw e;
    }
};
exports.getAllUsers = getAllUsers;
// Lấy user theo ID
const getUserInfoById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({
            where: { id: userId },
            raw: true,
        });
        return user || {};
    }
    catch (e) {
        throw e;
    }
};
exports.getUserInfoById = getUserInfoById;
// Cập nhật user
const updateUser = async (data) => {
    try {
        const user = await index_1.default.User.findOne({ where: { id: data.id } });
        if (user) {
            user.firstName = data.firstName;
            user.lastName = data.lastName;
            user.address = data.address;
            user.phoneNumber = data.phoneNumber;
            await user.save();
        }
        const allUsers = await index_1.default.User.findAll({ raw: true });
        return allUsers;
    }
    catch (e) {
        throw e;
    }
};
exports.updateUser = updateUser;
// Xóa user theo ID
const deleteUserById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({ where: { id: userId } });
        if (user)
            await user.destroy();
    }
    catch (e) {
        throw e;
    }
};
exports.deleteUserById = deleteUserById;
exports.default = {
    createNewUser: exports.createNewUser,
    getAllUsers: exports.getAllUsers,
    getUserInfoById: exports.getUserInfoById,
    updateUser: exports.updateUser,
    deleteUserById: exports.deleteUserById,
};
