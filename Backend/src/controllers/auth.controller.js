const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


/**
 * @name RegisterUserController
 * @description Register a new User, expects username, email and Password into the request body
 * @access Public
 */
async function registerUserController(req,res) {
    const {username, email, password}= req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please Provide Username, Email and Password"
        })
    }

    const isUserAlreadyRegistered = await userModel.findOne({
        $or: [{username}, {email}]
    })

    if(isUserAlreadyRegistered){
        return res.status(400).json({
            message:"Account Already Exists with this Email address or Username"
        })
    }

    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password:hash
    })

    const token = jwt.sign({
        id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: "7d"}  
    )
    res.cookie("token", token)
    res.status(201).json({
        message: "User Registered Successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    registerUserController,
 
}