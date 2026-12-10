import Booking from "../../model/Booking.model.js";
import Inventory from "../../model/Inventory.model.js";
import Room from "../../model/Room.model.js";
import Hotel from "../../model/Hotel.model.js";
import mongoose from "mongoose";

export const booking =async(req,res) =>{
    const session = await mongoose.startSession();
    try{
        const {hotelId,roomId,roomCount,checkIn,checkOut}=req.body;
        const userId = req.userId;
        
        if(!Number.isInteger(roomCount)){
            return res.status(400).json({message:"valid room count required"});
        }
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);

        if(checkOutDate <= checkInDate){
            return res.status(400).json({message:"Checkout date must be greater than chek in date"});
        }

        const milisecondsPerDay= 24*60*60*1000;

        const expectedNight = (checkOutDate - checkInDate) / milisecondsPerDay;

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
        

        const inventories = await Inventory.find({
            hotelId,
            roomId,
            date:{
                $gte:checkInDate,
                $lt:checkOutDate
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
            const error= new Error("Inventory not available for all selected dates");
            error.status=409;
            throw error;
        }

            //payment api which return success for cuccessful payment
           
            const paymentSuccess =true;
            if(!paymentSuccess){
                 const error= new Error("Inventory not available for all selected datePayment required");
                    error.status=402;
                    throw error;
            }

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
                    checkInDate:checkIn,
                    checkOutDate:checkOut,
                    status:"confirm",
                    paymentId:"ghdghghjkhjhjahkk"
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