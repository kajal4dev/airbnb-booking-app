import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
        hotelId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Hotel",
            required: true
        },
        roomId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Room",
            required: true
        },
        roomCount:{
            type:Number,
            required:true
        },
        status:{
            type:String,
            enum:["confirm","pending","cancel"],
            required: true
        },
        paymentStatus:{
            type:String,
            default:null
        },
        checkInDate:{
            type:Date,
            required: true
        },
        checkOutDate:{
            type:Date,
            required: true
        },
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Users",
            required: true
        },
        paymentId:{
             type:String,
            default: null
        }
},
{
    timestamps:true
});

const Booking = mongoose.model("Booking",bookingSchema);
export default Booking;