import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
    hotelId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hotel",
        required:true
    },
    roomId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Room",
        required:true
    },
    totalCount:{
        type:Number,
        required:true
    },
    bookedCount:{
        type:Number,
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    surgeFactor:{
        type:Number,
        required:true
    },
    close:{
        type:Boolean,
        required:true,
        default:false
    },
});

const Inventory = mongoose.model("Inventory", inventorySchema);
export default Inventory;