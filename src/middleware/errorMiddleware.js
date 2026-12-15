import { StatusCodes } from "http-status-codes";
import ApiResponse from "../utils/ApiResponse.js";

export const errorMiddleware =(err,req,res,next) =>{
const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
console.log("error");
return res.status(statusCode).json(new ApiResponse(statusCode,err.message || "Internal server error",null))
}