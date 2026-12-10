import mongoose from "mongoose";
import Hotel from "../../../model/Hotel.model.js";
import ContactInfo from "../../../model/ContactInfo.model.js";

export const deleteHotel = async(req,res)=>{
    const session = await mongoose.startSession();
    try{
        const {hotelId} = req.params;

        if(!hotelId){
            return res.status("400").json({"message":"hotelId is required"})
        }
        if(!mongoose.Types.ObjectId.isValid(hotelId)){
            return res.status(400).json({"message":"Invalid hotelId format"})
        }

        let deletedHotel;
        await session.withTransaction(async()=>{
            const hotel = await Hotel.findById(hotelId).session(session);

            if(!hotel){
              const error = new Error("Hotel not found");
                        error.status=404;
                        throw error;
            }  
            const contactInfoId = hotel.contactInfo;
            if(!contactInfoId){
                const error = new Error("Hotel contactInfo Id not found");
                        error.status=404;
                        throw error;
            }

                const deletedContactInfo = await ContactInfo.findByIdAndDelete(contactInfoId,
                    {session}
                );

                if(!deletedContactInfo){
                    const error = new Error("contactInfo not found or already deleted");
                            error.status="404";
                            throw error;
                 }

                 deletedHotel = await Hotel.findByIdAndDelete(hotelId,{session});
                    if(!deletedHotel){
                        const error = new Error("hotel not found or already deleted");
                                error.status="404";
                                throw error;
                 }
        });

        return res.status(200).json({message:"Hotel deleted successfully",data:deletedHotel});
    }catch(error){
        return res.status(error.status || 500).json({"message":error.message});
    }finally{
        if(session){
            await session.endSession();
        }
    }

}