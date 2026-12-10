import mongoose from "mongoose";
import Hotel from "../../../model/Hotel.model.js";
import ContactInfo from "../../../model/ContactInfo.model.js";

export const updateHotelById =async(req,res)=>{
    const session = await mongoose.startSession();
try{
    const {hotelId} = req.params;
    const {contactInfo,...hotelData} = req.body;

    if(!hotelId){
        return res.status(400).json({"message":"hotelId is required"});
    }

    if(!mongoose.Types.ObjectId.isValid(hotelId)){
        return res.status(400).json({"message":"Invalid hotelId format"});
    }

    await session.withTransaction(async()=>{
            const hotel = await Hotel.findById(hotelId).session(session);
            if(!hotel){
                const error = new Error("Hotel not found");
                error.status = "404";
                throw error;
            }
        if(contactInfo !==undefined){
            
            const contactInfoId = hotel.contactInfo;

            if(!contactInfoId){
                const error = new Error("Hotel contactInfo Id not found");
                        error.status="404";
                        throw error;
            }

            const updatedContactInfo = await ContactInfo.findByIdAndUpdate(
                contactInfoId,
                contactInfo,
                {
                    new:true,
                    runValidators:true,
                    session
                }
            );
             if(!updatedContactInfo){
                const error = new Error("Hotel contactInfo Id not found");
                error.status="404";
                throw error;
                }  
             }
        if(Object.keys(hotelData).length >0 ){
            const updatedHotel = await Hotel.findByIdAndUpdate(hotelId,
                hotelData,
                {
                    new:true,
                    runValidators:true,
                    session
                }

            );
            if(!updatedHotel){
                return res.status(404).json({"message":"hotel details not updated"});
            } 
        } 

    });
    const hotelUpdatedData = await Hotel.findById(hotelId);

    return res.status(200).json({
            message: "Hotel updated successfully",
            data: hotelUpdatedData
        });


    

} catch(error){
    return res.status(500).json({
            message: error.message
        });
}finally{
    if(session){
        await session.endSession();
    }
}
}

export const updateHotelDetailsById = async(req,res)=>{
    const session = await mongoose.startSession();
try{
    const {hotelId} = req.params;
    const{contactInfo,...hotelData}= req.body;

    if(!hotelId){
        return res.status(400).json({"message":"hotelId is required"});
    }

    if(!mongoose.Types.ObjectId.isValid(hotelId)){
        return res.status(400).json({"message":"Invalid hotelId format"});
    }
    
    let updatedHotel;

    await session.withTransaction(async()=>{
        const hotel = await Hotel.findById(hotelId).session(session);
        
        if(!hotel){
           const error = new Error("Hotel not found");
               error.status ="404"; 
               throw error;                                                                                                       
        }
        const contactInfoId = hotel.contactInfo;

        if(!contactInfoId){
            const error = new Error("Hotel contactInfo Id not found");
                    error.status="404";
                    throw error;
        }
        const updateContactInfo = await ContactInfo.findOneAndReplace({_id:contactInfoId},
            contactInfo
            ,
            {
                new:true,
                runValidators:true,
                session
            });

            if(!updateContactInfo){
                return res.status(404).json({"message":"hotel contactInfo not found"});
            }

            updatedHotel = await Hotel.findOneAndReplace({_id:hotelId},
                {...hotelData,
                contactInfo:contactInfoId
                },
                {
                new:true,
                runValidators:true,
                session
            }).populate("contactInfo");

            if(!updatedHotel){
                const error = new Error("Hotel contactInfo Id not found");
                    error.status="404";
                    throw error;           
                 }

            });

            return res.status(200).json({
                message: "Hotel updated successfully",
                data:updatedHotel
            });
    

} catch(error){
    return res.status(500).json({
            message: error.message
        });
}finally{
    if(session){
        await session.endSession();
    }
}
}