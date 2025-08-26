"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initUserModel = exports.User = void 0;
const sequelize_1 = require("sequelize");
class User extends sequelize_1.Model {
    static associate(models) {
        // define association here
    }
}
exports.User = User;
// Hàm khởi tạo model
const initUserModel = (sequelize) => {
    User.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        email: sequelize_1.DataTypes.STRING,
        password: sequelize_1.DataTypes.STRING,
        firstName: sequelize_1.DataTypes.STRING,
        lastName: sequelize_1.DataTypes.STRING,
        address: sequelize_1.DataTypes.STRING,
        phoneNumber: sequelize_1.DataTypes.STRING,
        gender: sequelize_1.DataTypes.BOOLEAN,
        image: sequelize_1.DataTypes.STRING,
        roleId: sequelize_1.DataTypes.STRING,
        positionId: sequelize_1.DataTypes.STRING,
    }, {
        sequelize,
        modelName: "User",
    });
};
exports.initUserModel = initUserModel;
