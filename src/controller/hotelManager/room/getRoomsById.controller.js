import Hotel from "../../../model/Hotel.model.js";
import Room from "../../../model/Room.model.js";
import mongoose from "mongoose";

export const getRoomsById = async(req,res)=>{
    try{
        const {hotelId,roomId} = req.params;
        if(!hotelId){
             return res.status(400).json({"message":"hotel Id is required"});
        }

        if(!mongoose.Types.ObjectId.isValid(hotelId)){
             return res.status(400).json({"message":"Invalid hotel Id"});
        }

        const hotel = await Hotel.findById(hotelId);

        if(!hotel){
            return res.status(404).json({"message":"Hotel not found"});
        }

        if(!roomId){
             return res.status(400).json({"message":"room id is required"});
        }

        if(!mongoose.Types.ObjectId.isValid(roomId)){
             return res.status(400).json({"message":"Invalid room Id"});
        }

        const room = await Room.findOne({_id:roomId,hotelId:hotelId});

        if(!room){
             return res.status(404).json({"message":"Room not found"});  
        }

        return res.status(200).json({"message":"Find Room successfully", roomData:room});  


    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal Server error"});
    }
}