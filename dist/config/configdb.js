"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const sequelize_1 = require("sequelize");
const sequelize = new sequelize_1.Sequelize('typescript', 'root', '2122004', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false, // Disable logging; default: console.log
});
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        // Tự động tạo bảng nếu chưa có
        await sequelize.sync({ alter: true });
        // alter: true sẽ cập nhật bảng theo model, force: true sẽ xóa và tạo lại bảng
        console.log('All models were synchronized successfully.');
    }
    catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};
exports.connectDB = connectDB;
exports.default = sequelize;
