import mongoose from "mongoose";

const guestSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    gender:{
        type:String,
        required: true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users",
        required: true
    },
},
{
    timestamps:true
});

const Guest = mongoose.model("Guest",guestSchema);
export default Guest;