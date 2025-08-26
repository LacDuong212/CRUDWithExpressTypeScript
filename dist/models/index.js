"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const configdb_1 = __importDefault(require("../config/configdb"));
const user_1 = require("./user");
const db = {};
// Khởi tạo model
(0, user_1.initUserModel)(configdb_1.default);
// Gán model vào db
db.User = user_1.User;
db.sequelize = configdb_1.default;
db.Sequelize = sequelize_1.Sequelize;
exports.default = db;
