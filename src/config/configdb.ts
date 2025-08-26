import { Sequelize } from "sequelize";

const sequelize = new Sequelize('typescript', 'root', '2122004', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false, // Disable logging; default: console.log
});

export const connectDB = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        // Tự động tạo bảng nếu chưa có
        await sequelize.sync({ alter: true }); 
        // alter: true sẽ cập nhật bảng theo model, force: true sẽ xóa và tạo lại bảng
        console.log('All models were synchronized successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

export default sequelize;
