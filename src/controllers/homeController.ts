// src/controllers/homeController.ts
import { Request, Response } from "express";
import db from "../models/index";
import CRUDService from "../services/CRUDService";

// Interface cho dữ liệu tạo/cập nhật User
interface IUserInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address?: string;
  phoneNumber?: string;
  gender?: boolean;
  image?: string | null;
  roleId?: string;
  positionId?: string;
}

const getHomePage = async (req: Request, res: Response) => {
  try {
    const data = await db.User.findAll();
    return res.render("homepage.ejs", { data: JSON.stringify(data) });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
};

const getAboutPage = (req: Request, res: Response) => {
  return res.render("test/about.ejs");
};

const getCRUD = (req: Request, res: Response) => {
  return res.render("crud.ejs");
};

const getFindAllCrud = async (req: Request, res: Response) => {
  try {
    const data = await CRUDService.getAllUsers();
    return res.render("users/findAllUser.ejs", { datalist: data });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
};

const postCRUD = async (req: Request<{}, {}, IUserInput>, res: Response) => {
  try {
    const message = await CRUDService.createNewUser(req.body);
    console.log(message);
    return res.send("Post CRUD to server");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
};

const getEditCRUD = async (req: Request, res: Response) => {
  const userId = req.query.id as string;
  if (userId) {
    try {
      const userData = await CRUDService.getUserInfoById(userId);
      return res.render("users/updateUser.ejs", { datalist: userData });
    } catch (e) {
      console.error(e);
      return res.status(500).send("Server error");
    }
  } else {
    return res.status(404).send("User not found");
  }
};

const putCRUD = async (req: Request<{}, {}, IUserInput>, res: Response) => {
  try {
    const data = req.body;
    await CRUDService.updateUser(data);
    return res.render("users/updateUser.ejs", { datalist: data });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
};

const deleteCRUD = async (req: Request, res: Response) => {
  const userId = req.query.id as string;
  if (userId) {
    try {
      await CRUDService.deleteUserById(userId);
      return res.send("Delete the user succeed");
    } catch (e) {
      console.error(e);
      return res.status(500).send("Server error");
    }
  } else {
    return res.status(404).send("User not found");
  }
};

export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  getFindAllCrud,
  postCRUD,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
