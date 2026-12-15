import Booking from "../../model/Booking.model.js";
import Inventory from "../../model/Inventory.model.js";
import Room from "../../model/Room.model.js";
import Hotel from "../../model/Hotel.model.js";
import mongoose from "mongoose";
import dayjs from "dayjs";
import ApiResponse from "../../utils/ApiResponse.js";
import sendResponse from "../../utils/sendResponse.js"; 
import { StatusCodes } from "http-status-codes";

export const booking =async(req,res) =>{

    // withTransaction() automatically aborts the transaction if an error is thrown inside its callback.
// So you do not need to manually call session.abortTransaction() in your current implementation.


    let session;
    try{
        session = await mongoose.startSession();
        const {hotelId,roomId,roomCount,checkIn,checkOut}=req.body;
        const userId = req.userId;
        
        // const checkInDate = new Date(checkIn);
        // const checkOutDate = new Date(checkOut);
        // const milisecondsPerDay= 24*60*60*1000;

        // const expectedNight = (checkOutDate - checkInDate) / milisecondsPerDay;
        const expectedNight = dayjs(checkOut).diff(dayjs(checkIn),"day");
         
        let booking;
         await session.withTransaction(async()=>{
        const hotel = await Hotel.findById(hotelId).session(session);
    
        if(!hotel){
            const error= new Error("hotel not found");
            error.status=404;
            throw error;
        }
        
        const room = await Room.findById(roomId).session(session);

        if(!room){
            const error= new Error("room not found");
            error.status=404;
            throw error;        }
        
        if(room.hotelId.toString() !== hotelId){
            const error= new Error("room not belongs to this hotel");
            error.status=404;
            throw error;
        }

        const inventories = await Inventory.find({
            hotelId,
            roomId,
            date:{
                $gte:checkIn,
                $lt:checkOut
            }
        }).session(session).sort({date:1});

        if(inventories.length !== expectedNight){
            const error= new Error("Inventory not available for all selected dates");
            error.status=409;
            throw error;  
        }

        const unavaliableInventory = inventories.find((inventory) =>{
            const avaliableRooms = inventory.totalCount - inventory.bookedCount;
            return (
                inventory.close !==false || avaliableRooms <roomCount
            )
        });

        if(unavaliableInventory){
            const error= new Error("Room availability changed.Please select another date");
            error.status=409;
            throw error;
        }
           
            // const paymentSuccess =true;
            // if(!paymentSuccess){
            //      const error= new Error("Inventory not available for all selected datePayment required");
            //         error.status=402;
            //         throw error;
            // }

            const updates = await Inventory.bulkWrite(
                inventories.map((inventory)=>({
                updateOne:{
                    filter:{
                        _id:inventory._id,
                        close:{$ne:true},
                        bookedCount:{$lte: inventory.totalCount - roomCount}
                    }
                ,
                update:{
                    $inc:{
                        bookedCount : roomCount
                     },
                     $set:{
                        close:inventory.bookedCount+roomCount === inventory.totalCount
                     }
                }}
            }
                )
            ),
            {
                session
            }
            );

            if(updates.modifiedCount !== expectedNight){
                const error= new Error("Room avaliability Changes select other date");
                    throw error;
            }

                [booking] = await Booking.create([{
                    hotelId,
                    roomId,
                    userId,
                    roomCount,
                    checkInDate:checkIn,
                    checkOutDate:checkOut,
                    status:"pending",
                    paymentId:null
        }],
    {session});
            if(!booking){
                const error= new Error("booking failed");
                    error.status=400;
                    throw error;
            }
             });
            return res.status(201).json({message:"booking created successfully",bookingData:booking});
        
    }catch(error){
        console.log(error);
        
         return res.status(error.status || 500).json({
        message: error.message || "Internal server error"
    });
    }finally{
        if(session){
            await session.endSession();
        }
    }
}