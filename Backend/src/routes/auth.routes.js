const express = require("express")
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware.js")

const authRouter = express.Router()

// ! It's Route Documentation Comment
/**
 * @route POST  api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post("/register",authController.registerUserController)

/**
 * @route POST  api/auth/login
 * @description Login user with email and password
 * @access Public
 */

authRouter.post("/login",authController.loginUserController)

module.exports = authRouter