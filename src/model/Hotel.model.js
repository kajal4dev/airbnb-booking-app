import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
    city:{
        type:String,
        required:true
    },
    active:{
        type:Boolean,
        required:true
    },
    photos:{
        type:[String],
        default:[],
        required:true
    },
    aminities:{
        type:[String],
        default:[]
    },
    contactInfo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"ContactInfo",
        required:true
    }
});

const Hotel = mongoose.model("Hotel", hotelSchema);
export default Hotel;