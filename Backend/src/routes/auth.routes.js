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

/**
 * @route GET  api/auth/logout
 * @description Clear Token from user cookie and add the token in blacklist
 * @access Public
 */
authRouter.get("/logout",authController.logoutUserController)


/**
 * @route GET  api/auth/getData
 * @description Get the current logged in user Details
 * @access Private
 */

authRouter.get("/getData", authMiddleware.authUser, authController.getDataController)




module.exports = authRouter