import express from "express";
import { sendMessage,getMessage } from "../Controllers/message.controller.js";
import protectRoute from "../MiddleWares/protectRoute.js";
const messageRoutes=express.Router()

messageRoutes.get('/:id',protectRoute,getMessage);
messageRoutes.post('/send/:id',protectRoute,sendMessage);

export default messageRoutes;