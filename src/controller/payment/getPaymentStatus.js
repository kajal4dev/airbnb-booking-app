import mongoose from "mongoose";
import Booking from "../../model/Booking.model.js";
import ApiResponse from "../../utils/ApiResponse.js";
import sendResponse from "../../utils/sendResponse.js";
import {StatusCodes} from  "http-status-codes";

export const getPaymentStatus =async(req,res)=>{
    try{
        const {bookingId} = req.query;

        if(!bookingId || !mongoose.Types.ObjectId.isValid(bookingId)){
            return sendResponse(res,new ApiResponse(StatusCodes.BAD_REQUEST,"Booking Id is required"));
        }

        const booking = await Booking.findById(bookingId);
        if(!booking){
            return sendResponse(res,new ApiResponse(StatusCodes.BAD_REQUEST,"Booking does not exist"));
        }
         return sendResponse(res,new ApiResponse(StatusCodes.OK,`Booking payment status is ${booking.paymentStatus}`,booking));

    }catch(error){
        console.log(error);
                res.status(500).json({message:"Internal server error"});

    }
}