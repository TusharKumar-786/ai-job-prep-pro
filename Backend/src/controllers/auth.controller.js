
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model");

// Cookie configuration for local and production
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production"
        ? "none"
        : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
};


/**
 * @name RegisterUserController
 * @description Register a new User
 * @access Public
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please Provide Username, Email and Password"
        });
    }

    const isUserAlreadyRegistered = await userModel.findOne({
        $or: [{ username }, { email }]
    });

    if (isUserAlreadyRegistered) {
        return res.status(400).json({
            message: "Account Already Exists with this Email address or Username"
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash
    });

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.cookie("token", token, cookieOptions);

    res.status(201).json({
        message: "User Registered Successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}


/**
 * @name LoginUserController
 * @description Login a User
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "Invalid Email or Password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid Email or Password"
        });
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
        message: "User Logged In Successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}


/**
 * @name LogoutUserController
 * @description Clear Token from user cookie and add the token in blacklist
 * @access Public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token;

    if (token) {
        await tokenBlacklistModel.create({ token });
    }

    res.clearCookie("token", cookieOptions);

    res.status(200).json({
        message: "User Logged Out Successfully"
    });
}


/**
 * @name GetUserController
 * @description Get the Current Logged in user Details.
 */
async function getDataController(req, res) {
    const user = await userModel.findById(req.user.id);

    res.status(200).json({
        message: "user details fetched Successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}


module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getDataController
};
