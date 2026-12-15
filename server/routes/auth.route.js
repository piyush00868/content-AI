import express from "express";
import {
  createUser,
  loginUser,
  logout,
  getCurrentUser,
} from "../controllers/auth.controller.js";
import {isAuth} from "../middlewares/isAuth.js";
const authRouter = express.Router();

authRouter.post("/signup", createUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logout);
authRouter.get("/get-user", isAuth, getCurrentUser);
export default authRouter;