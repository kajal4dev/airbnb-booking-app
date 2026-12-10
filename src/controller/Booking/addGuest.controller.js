import Booking from "../../model/Booking.model.js";
import BookingGuest from "../../model/BookingGuest.model.js";
import Guest from "../../model/Guest.model.js";

export const addGuest =async(req,res)=>{
    try{
        const {bookingId} = req.params;
        const {guestId} = req.body;

        const userId = req.userId;

        if(!bookingId || !guestId ||!userId){
        return res.status(400).json({
            message: "Input fields are required"
        });
        }

        const booking = await Booking.findById(bookingId);

        if(!booking){
          return res.status(404).json({
            message: "Invalid booking id"
        });  
        }

        if(booking.status !== "confirm"){
          return res.status(400).json({
            message: "cannot add guest to this booking"
        });  
        }

        if(booking.userId.toString() !== userId){
            return res.status(403).json({
            message: "You are not authorised for this order"
        });  
        }

        const guest = await Guest.findById(guestId);
        if(!guest){
          return res.status(404).json({
            message: "Invalid guest Id"
        });  
        }

        if(guest.userId.toString() !== userId){
        return res.status(403).json({
            message: "This guest not belongs to use"
        });
        }

        const existingGuest = await BookingGuest.findOne({
            bookingId,
            guestId
        });

        if (existingGuest) {
            return res.status(409).json({
                message: "Guest already added to this booking"
            });
        }
      
        const addGuestToBooking = await BookingGuest.create(
            {
                bookingId,
                guestId 
            }
        );
        return res.status(201).json({
            message: "Guest user added successfully",data:addGuestToBooking
        });
        

    }catch(error){
        console.log(error.message);
        return res.status(500).json({
            message: "Failed to add guest in the booking"
        });
    }
}