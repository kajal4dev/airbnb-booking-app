import User from "../../model/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import ApiResponse from "../../utils/ApiResponse.js";
import sendResponse from "../../utils/sendResponse.js";
import { StatusCodes } from "http-status-codes";

const login =async(req,res)=>{
try{
const{email,password} = req.body;

// const normalizedEmail = email.toLowerCase().trim();
const user = await User.findOne({email}).select("+password");

if(!user){
    return sendResponse(res, new ApiResponse(StatusCodes.NOT_FOUND,"User not found"))
}
const hashPassword = user.password;
const  isPasswordValid = await bcrypt.compare(password,hashPassword);
if(!isPasswordValid){
    return sendResponse(res, new ApiResponse(StatusCodes.UNAUTHORIZED,"Invalid Password"))

}
if(!process.env.JWT_ACCESS_SECRET ||
    !process.env.JWT_REFRESH_SECRET ||
    !process.env.JWT_ACCESS_EXPIRES_IN ||
    !process.env.JWT_REFRESH_EXPIRES_IN 
){
    throw new Error("Environment variables are missing");
}

const accessToken = jwt.sign(
        {userId : user._id.toString()},
        process.env.JWT_ACCESS_SECRET,
        {expiresIn: process.env.JWT_ACCESS_EXPIRES_IN}
);

const refreshToken = jwt.sign(
    {userId:user._id.toString()},
    process.env.JWT_REFRESH_SECRET,
    {expiresIn:process.env.JWT_REFRESH_EXPIRES_IN}
);

    return sendResponse(res, new ApiResponse(StatusCodes.OK,"User loggedIn successfully",{accessToken,refreshToken}))

}catch(error){
    console.log(error.message);
    return sendResponse(res, new ApiResponse(StatusCodes.INTERNAL_SERVER_ERROR,"Failed to login"))}
}
export default login;