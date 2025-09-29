import express from "express"
import {signup,login,logout} from '../Controllers/auth.controller.js'

const authrouter=express.Router()

authrouter.post('/signup',signup)

authrouter.post('/login',login)

authrouter.post('/logout',logout)

export default authrouter;