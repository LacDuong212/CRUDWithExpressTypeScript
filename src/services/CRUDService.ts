import bcrypt from "bcryptjs";
import db from "../models/index";
import { User } from "../models/user";

const salt = bcrypt.genSaltSync(10);

// Interface cho dữ liệu tạo/cập nhật User
export interface IUserInput {
  id?: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address?: string;
  phoneNumber?: string;
  gender?: boolean | string;
  roleId?: string;
  positionId?: string;
  image?: string | null;
}

// Hash password
const hashUserPassword = async (password: string): Promise<string> => {
  try {
    const hashPassword = await bcrypt.hash(password, salt);
    return hashPassword;
  } catch (e) {
    throw e;
  }
};

// Tạo user mới
export const createNewUser = async (data: IUserInput): Promise<string> => {
  try {
    const hashPassword = await hashUserPassword(data.password);
    await db.User.create({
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
  } catch (e) {
    throw e;
  }
};

// Lấy tất cả users
export const getAllUsers = async (): Promise<User[]> => {
  try {
    const users = await db.User.findAll({ raw: true });
    return users;
  } catch (e) {
    throw e;
  }
};

// Lấy user theo ID
export const getUserInfoById = async (userId: string | number): Promise<User | {}> => {
  try {
    const user = await db.User.findOne({
      where: { id: userId },
      raw: true,
    });
    return user || {};
  } catch (e) {
    throw e;
  }
};

// Cập nhật user
export const updateUser = async (data: IUserInput): Promise<User[]> => {
  try {
    const user = await db.User.findOne({ where: { id: data.id } });
    if (user) {
      user.firstName = data.firstName;
      user.lastName = data.lastName;
      user.address = data.address;
      user.phoneNumber = data.phoneNumber;
      await user.save();
    }
    const allUsers = await db.User.findAll({ raw: true });
    return allUsers;
  } catch (e) {
    throw e;
  }
};

// Xóa user theo ID
export const deleteUserById = async (userId: string | number): Promise<void> => {
  try {
    const user = await db.User.findOne({ where: { id: userId } });
    if (user) await user.destroy();
  } catch (e) {
    throw e;
  }
};

export default {
  createNewUser,
  getAllUsers,
  getUserInfoById,
  updateUser,
  deleteUserById,
};
