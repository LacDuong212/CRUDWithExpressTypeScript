import express, { Application } from "express";
import homeController from "../controllers/homeController";

const router = express.Router();

const initWebRoutes = (app: Application) => {
  // Route test cơ bản
  router.get("/", (req, res) => {
    return res.send("Võ Nguyễn Hòa Lạc Dương");
  });

  // HomePage / About / CRUD
  router.get("/home", homeController.getHomePage);
  router.get("/about", homeController.getAboutPage);
  router.get("/crud", homeController.getCRUD);

  // CRUD API
  router.post("/post-crud", homeController.postCRUD);
  router.get("/get-crud", homeController.getFindAllCrud);
  router.get("/edit-crud", homeController.getEditCRUD);
  router.post("/put-crud", homeController.putCRUD);
  router.get("/delete-crud", homeController.deleteCRUD);

  // Gắn router vào app
  app.use("/", router);
};

export default initWebRoutes;