import Inventory from "../../model/Inventory.model.js";
import Booking from "../../model/Booking.model.js ";
import mongoose from "mongoose";
import dayjs from "dayjs";

export const cancelBooking = async(req,res)=>{
    const session = await mongoose.startSession();
try{
    const {bookingId} = req.params;
    await session.withTransaction(async()=>{

        const booking = await Booking.findOne(
        {_id : bookingId,
        userId:req.userId,
            status:{
                $ne:"cancel"
            }
        }).session(session);

        if(!booking){
            const error = new Error("Booking is already cancelled or does not exists");
             error.status =404;
             throw error;
        }

        const totalDays = dayjs(booking.checkOutDate).diff(dayjs(booking.checkInDate),"day");
        const inventories = await Inventory.find({
            hotelId : booking.hotelId,
            roomId : booking.roomId,
            date:{
                $gte: booking.checkInDate,
                $lt : booking.checkOutDate
            }
        }).session(session).sort({date:1});

console.log(inventories);
        const update = await Inventory.bulkWrite(
            inventories.map((inventory)=>({
                updateOne:{
                    filter:{
                        _id:inventory._id,
                    },
                    update:{
                        $set:{ bookedCount : inventory.bookedCount-booking.roomCount,
                                close: inventory.bookedCount - booking.roomCount >= inventory.totalCount
                        }
                        // $inc:{bookedCount :-booking.roomCount},
                        // $set:{  close: inventory.bookedCount - booking.roomCount >= inventory.totalCount
                        // }


                    }
                }
            }

            )),
            {
                session
            }
        );
console.log(update.modifiedCount);
console.log(update.matchedCount);
console.log(totalDays);


    if(update.modifiedCount !== totalDays){
        const error= new Error("Failed to update inventory");
                        throw error;
    }
    //refund payment 
    // const cancelBookingStatus ={status:"cancel"};
    // const updatedBooking = await booking.findByIdAndUpdate(booking._id,cancelBookingStatus,
    //     {new:true,
    //     runValidators:true,
    //     session
    //     }
    // );

    booking.status = "cancel";
    await booking.save({session});

    // if(!updatedBooking){
    //     const error= new Error("Failed to cancel booking");
    //     error.statusCode=400;
    //              throw error;
    // }



    });
    return res.status(200).json({
            message: "Booking cancelled successfully"
        });


}catch(error){
    console.log(error.message);
    return res.status(500).json({
            message: error.message
        });
}finally{
if(session){
    await session.endSession();
}
}
}