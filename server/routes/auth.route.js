import express from "express";
import { createUser,loginUser,logout } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/signup", createUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logout);

export default authRouter;