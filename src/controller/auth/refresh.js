import jwt from "jsonwebtoken";
import ApiResponse from "../../utils/ApiResponse.js";
import sendResponse from "../../utils/sendResponse.js";
import { StatusCodes } from "http-status-codes";

const refresh =async(req,res,next)=>{
try{
const {refreshToken} = req.body;
if(!refreshToken){
    return sendResponse(res, new ApiResponse(StatusCodes.UNAUTHORIZED,"refresh token is required"));
}

 const decode = jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET);

 if(!decode.userId){
    return sendResponse(res, new ApiResponse(StatusCodes.UNAUTHORIZED,"UserId does not exist in refresh token"));

 }

 if(!process.env.JWT_ACCESS_SECRET ||
    !process.env.JWT_REFRESH_SECRET ||
    !process.env.JWT_ACCESS_EXPIRES_IN ||
    !process.env.JWT_REFRESH_EXPIRES_IN 
){
    throw new Error("Environment variables are missing");
}

 const accessToken =jwt.sign(
    {userId:decode.userId},
    process.env.JWT_ACCESS_SECRET,
    {expiresIn:process.env.JWT_ACCESS_EXPIRES_IN}
);
const newRefreshToken =jwt.sign(
    {userId:decode.userId},
    process.env.JWT_REFRESH_SECRET,
    {expiresIn:process.env.JWT_REFRESH_EXPIRES_IN}
);
    return sendResponse(res, new ApiResponse(StatusCodes.OK,"Token generated successfully",{accessToken,newRefreshToken}));

}catch(error){
    console.log(error);
next(error)}
}
export default refresh;