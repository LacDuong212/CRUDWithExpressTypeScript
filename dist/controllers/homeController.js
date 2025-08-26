"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = __importDefault(require("../models/index"));
const CRUDService_1 = __importDefault(require("../services/CRUDService"));
const getHomePage = async (req, res) => {
    try {
        const data = await index_1.default.User.findAll();
        return res.render("homepage.ejs", { data: JSON.stringify(data) });
    }
    catch (e) {
        console.error(e);
        return res.status(500).send("Server error");
    }
};
const getAboutPage = (req, res) => {
    return res.render("test/about.ejs");
};
const getCRUD = (req, res) => {
    return res.render("crud.ejs");
};
const getFindAllCrud = async (req, res) => {
    try {
        const data = await CRUDService_1.default.getAllUsers();
        return res.render("users/findAllUser.ejs", { datalist: data });
    }
    catch (e) {
        console.error(e);
        return res.status(500).send("Server error");
    }
};
const postCRUD = async (req, res) => {
    try {
        const message = await CRUDService_1.default.createNewUser(req.body);
        console.log(message);
        return res.send("Post CRUD to server");
    }
    catch (e) {
        console.error(e);
        return res.status(500).send("Server error");
    }
};
const getEditCRUD = async (req, res) => {
    const userId = req.query.id;
    if (userId) {
        try {
            const userData = await CRUDService_1.default.getUserInfoById(userId);
            return res.render("users/updateUser.ejs", { datalist: userData });
        }
        catch (e) {
            console.error(e);
            return res.status(500).send("Server error");
        }
    }
    else {
        return res.status(404).send("User not found");
    }
};
const putCRUD = async (req, res) => {
    try {
        const data = req.body;
        await CRUDService_1.default.updateUser(data);
        return res.render("users/updateUser.ejs", { datalist: data });
    }
    catch (e) {
        console.error(e);
        return res.status(500).send("Server error");
    }
};
const deleteCRUD = async (req, res) => {
    const userId = req.query.id;
    if (userId) {
        try {
            await CRUDService_1.default.deleteUserById(userId);
            return res.send("Delete the user succeed");
        }
        catch (e) {
            console.error(e);
            return res.status(500).send("Server error");
        }
    }
    else {
        return res.status(404).send("User not found");
    }
};
exports.default = {
    getHomePage,
    getAboutPage,
    getCRUD,
    getFindAllCrud,
    postCRUD,
    getEditCRUD,
    putCRUD,
    deleteCRUD,
};
