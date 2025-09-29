import express from "express";
import protectRoute from "../MiddleWares/protectRoute.js";
import getUsersForSideBar  from "../Controllers/user.controller.js";
const userRoutes=express.Router();

userRoutes.get("/",protectRoute,getUsersForSideBar);

export default userRoutes