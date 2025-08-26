import { Sequelize } from "sequelize";
import sequelize from "../config/configdb";
import { User, initUserModel } from "./user";

const db: any = {};

// Khởi tạo model
initUserModel(sequelize);

// Gán model vào db
db.User = User;

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;