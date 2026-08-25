import express from "express";
import { register }        from "../controllers/auth/register.controller.js";
import { login }           from "../controllers/auth/login.controller.js";
import { forgotPassword }  from "../controllers/auth/forgotPassword.controller.js";
import { resetPassword }   from "../controllers/auth/resetPassword.controller.js";
import { loginLimitter }   from "../Config/rateLimit.config.js";

const authRouter = express.Router();

authRouter.post("/register",                    register);
authRouter.post("/login",       loginLimitter,  login);
authRouter.post("/forgot-password",             forgotPassword);
authRouter.post("/reset-password/:token",       resetPassword);

export default authRouter;
