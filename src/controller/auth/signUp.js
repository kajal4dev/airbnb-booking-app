import bcrypt from "bcrypt";
import User from "../../model/User.model.js";
import sendResponse from "../../utils/sendResponse.js";
import { StatusCodes } from "http-status-codes";
import ApiResponse from "../../utils/ApiResponse.js";

const signUp = async(req,res,next)=>{
    try{
        const {firstName,lastName,email,password} = req.body;
        const hashPassword = await bcrypt.hash(password,10);

        const existingUser = await User.findOne({email});

        if(existingUser){
            return sendResponse(res, new ApiResponse(StatusCodes.CONFLICT, "Email already exists" ));
        }
        const user = await User.create({
            firstName,
            lastName,
            email,
            password:hashPassword,
            role:"guest"
        })
        if(!user){
            return sendResponse(res,new ApiResponse(StatusCodes.INTERNAL_SERVER_ERROR,"Failed to create user"));
        }
        if(user){
            return sendResponse(res,new ApiResponse(StatusCodes.CREATED,"User created successfully",user));
        }

    }catch(error){
        console.log(error.message);
        next(error);
    }
}
 export default signUp;