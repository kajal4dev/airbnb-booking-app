import Hotel from "../../../model/Hotel.model.js";
import Room from "../../../model/Room.model.js";
import mongoose from "mongoose";

export const createRoom =async(req,res) =>{
    try{
        const {hotelId} = req.params;
        const{photos,aminities,type,capacity,totalCount,basePrice} =req.body;

        if(!hotelId){
             return res.status(400).json({"message":"Invalid hotel Id"});
        }

        if(!mongoose.Types.ObjectId.isValid(hotelId)){
             return res.status(400).json({"message":"Invalid hotel Id"});
        }

        const hotel = await Hotel.findById(hotelId);

        if(!hotel){
            return res.status(404).json({"message":"Hotel not found"});
        }

        if(photos ==undefined || aminities==undefined || !type || capacity==undefined || totalCount==undefined || basePrice == undefined){
             return res.status(400).json({"message":"All Input fields of hotels are required"});
        }

        const room = await Room.create({
            hotelId,
            photos,
            aminities,
            type,
            basePrice,
            capacity,
            totalCount
        });

        if(!room){
             return res.status(400).json({message:"All Input fields of hotels are required"});
        }
             return res.status(201).json({message:"Room created successfully",data:room});

    }catch(error){
        return res.status(500).json({
        message: error.message
    });
    }
}