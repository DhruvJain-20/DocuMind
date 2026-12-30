import { User } from "../models/user.models.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import generateOTP from "../utils/generateOTP.js"
import sendMail from "../utils/sendMail.js"

const registerUser = asyncHandler(async (req,res) => {
    //Algorithm :
    //Get email and password
    //Check if email and password is non empty
    //Check if user is not already exists
    //Create user
    //Check if user is created
    //Send response
    const {email,password} = req.body
    if(email === "" || password === "")
    {
        throw new ApiError(400,"All fields are required")
    }
    const userExist = await User.findOne({email})
    if(userExist)
    {
        throw new ApiError(409,"User already exists")
    }
    const user = await User.create({
        email : email,
        password : password
    })
    const userCreated = await User.findById(user._id).select("-password")
    if(!userCreated)
    {
        throw new ApiError(500,"Error while creating user")
    }
    return res.status(200).json(new ApiResponse(200,userCreated,"User created successfully"))
})

const sendOTP = async (req, res) => {
    //Algorithm :
    //Find user
    //Check if user exist
    //Check if account is verified
    //Generate otp
    //Save user otp and expiry
    //Send otp
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        // if (user.isEmailVerified) {
        //     return res.status(400).json({
        //         message: "Email already verified"
        //     });
        // }
        const otp = generateOTP();
        user.emailOTP = otp;
        user.emailOTPExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();
        await sendMail(
            email,
            "Email Verification OTP",
            `<h2>Your OTP is ${otp}</h2>
             <p>This OTP is valid for 5 minutes.</p>`
        );
        return res.status(200).json({
            message: "OTP sent successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const verifyOTP = async (req, res) => {
    //Algorithm :
    //Find user
    //check if otp and expiry exist
    //check if otp is expired
    //check if og otp match the otp
    //change user details and save it
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        if (!user.emailOTP || !user.emailOTPExpiry) {
            return res.status(400).json({
                message: "Please request an OTP first"
            });
        }
        if (Date.now() > user.emailOTPExpiry.getTime()) {
            return res.status(400).json({
                message: "OTP has expired"
            });
        }
        if (otp != user.emailOTP) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }
        user.isEmailVerified = true;
        user.emailOTP = undefined;
        user.emailOTPExpiry = undefined;
        await user.save();
        return res.status(200).json({
            message: "Email verified successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const loginUser = asyncHandler(async (req,res) => {
    //Algorithm :
    //Get email and password
    //Check if any field is empty
    //Find user
    //Check if user exist
    //Check if password is correct
    const {email,password} = req.body
    if(email === "" || password === "")
    {
        throw new ApiError(400,"All fields are required")
    }
    const user = await User.findOne({email})
    if(!user)
    {
        throw new ApiError(404,"User not found")
    }
    const isCorrect = await user.isPasswordCorrect(password)
    if(!isCorrect)
    {
        throw new ApiError(401,"Incorrect password")
    }
    const userLoggedIn = await User.findById(user._id).select("-password")
    return res.status(200).json(new ApiResponse(200,userLoggedIn,"User logged in successfully"))
})

const changePassword = asyncHandler(async (req,res) => {
    //Algorithm :
    //Get email and new password
    //Check is email or password is empty
    //Check is user exists
    //Change password
    const {email,newPassword} = req.body
    if(email === "" || newPassword === "")
    {
        throw new ApiError(400,"All fields are required")
    }
    const user = await User.findOne({email})
    if(!user)
    {
        throw new ApiError(404,"User not found")
    }
    user.password = newPassword
    await user.save({validateBeforeSave : false})
    const u = await User.findById(user._id).select('-password')
    return res.status(200).json(new ApiResponse(200,u,"Password changed successfully"))
})

export {registerUser,sendOTP,verifyOTP,loginUser,changePassword}
