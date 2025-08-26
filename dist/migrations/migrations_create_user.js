"use strict";
const sequelize_1 = require("sequelize");
module.exports = {
    async up(queryInterface) {
        await queryInterface.createTable('Users', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: sequelize_1.DataTypes.INTEGER
            },
            email: { type: sequelize_1.DataTypes.STRING },
            password: { type: sequelize_1.DataTypes.STRING },
            firstName: { type: sequelize_1.DataTypes.STRING },
            lastName: { type: sequelize_1.DataTypes.STRING },
            address: { type: sequelize_1.DataTypes.STRING },
            phoneNumber: { type: sequelize_1.DataTypes.STRING },
            gender: { type: sequelize_1.DataTypes.BOOLEAN },
            image: { type: sequelize_1.DataTypes.STRING },
            roleId: { type: sequelize_1.DataTypes.STRING },
            positionId: { type: sequelize_1.DataTypes.STRING },
            createdAt: { allowNull: false, type: sequelize_1.DataTypes.DATE },
            updatedAt: { allowNull: false, type: sequelize_1.DataTypes.DATE },
        });
    },
    async down(queryInterface) {
        await queryInterface.dropTable('Users');
    }
};
