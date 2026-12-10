import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    status:{
        type:String,
        enum:["success","pending","failed"],
        required: true
    },
    tranctionId:{
        type:String,
        required: true
    },
    price:{
        type:String,
        required: true
    }
},
{
    timestamps:true
});

const Payment = mongoose.model("Payment",paymentSchema);
export default Payment;