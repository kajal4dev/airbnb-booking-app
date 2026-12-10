import  Hotel from "../../../model/Hotel.model.js";
import Room from "../../../model/Room.model.js";

export const updateRoomById =async(req,res)=>{
try{
    const {hotelId,roomId} =req.params;

    if(!hotelId){
        return res.status(400).json({message:"hotel Id is required"});
    }
    if(!roomId){
        return res.status(400).json({message:"Room Id is required"});
    }
    const hotel = await Hotel.findById(hotelId);
    
    if(!hotel){
        return res.status(404).json({message:"hotel is not found"});
    }

    const existingRoom = await Room.findOne(
        { _id:roomId,
            hotelId : hotelId,
        });
    
        if(!existingRoom){
            return res.status(404).json({message:"Room not found"});
        }


    const updatedRoom = await Room.findOneAndReplace(
        { _id:roomId,
            hotelId : hotelId,
        },
        {
          hotelId:hotelId,
          ...req.body,
          createdAt:existingRoom.createdAt
        },
        {
            new:true,
            runValidators:true
        }
    );
    if(!updatedRoom){
        return res.status(404).json({message:"room not ufound"});
    }
            return res.status(200).json({message:"Room updated successfully",data:updatedRoom});


}catch(error){
 console.log(error);
        return res.status(500).json({message:"Internal Server error"});

}
}