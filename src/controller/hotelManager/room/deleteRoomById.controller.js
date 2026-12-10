import Hotel from "../../../model/Hotel.model.js";
import Room from "../../../model/Room.model.js";
import mongoose from "mongoose";

export const deleteRoomById =async(req,res)=>{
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

        const deletedRoom = await Room.findOneAndDelete({_id:roomId,hotelId:hotelId});

        if(!deletedRoom){
             return res.status(404).json({"message":"Room not found or already deleted"});  
        }

        return res.status(200).json({"message":" Room deleted successfully",deletedRoom:deletedRoom});  

    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal Server error"});

    }
} 