import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    hotelId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hotel",
        required:true
    },
    photos:{
        type:[String],
        default:[]
    },
    aminities:{
        type:[String],
        default:[]
    },
    type:{
        type:String,
        required:true 
    },
    capacity:{
        type:Number,
        required:true
    },
    basePrice:{
        type:Number,
        required:true
    },

    totalCount:{
        type:Number,
        required:true
    },
    
},
{timestamps:true}
);

const Room = mongoose.model("Room",roomSchema);
export default Room;