import mongoose from "mongoose";

const bookingGuestSchema = new mongoose.Schema({
    bookingId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Booking",
        required: true
    },
    guestId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Guest",
        required: true
    },
},
{
    timestamps:true
});

const BookingGuest = mongoose.model("BookingGuest",bookingGuestSchema);
export default BookingGuest;