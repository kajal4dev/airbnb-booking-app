import ContactInfo from "../../../model/ContactInfo.model.js";
import Hotel from "../../../model/Hotel.model.js";
import mongoose from "mongoose";

export const createHotels = async(req,res)=>{
        const session = await mongoose.startSession();
try{

    const {city,aminities,photos,active,contactInfo}=req.body;

    if(!city ||typeof active !== "boolean"){
        return res.status(400).json({"message":"All Input fields of hotels are required"});
    }

    if(!contactInfo || !contactInfo.name || !contactInfo.completeAddress || !contactInfo.phoneNumber || !contactInfo.location || !contactInfo.email){
        return res.status(400).json({"message":"All Input fields of contactInfo are required"});
    }

    let hotel;
    
    await session.withTransaction(async()=>{
    const [contactInformation] = await ContactInfo.create(
        [{
        name: contactInfo.name,
        completeAddress:contactInfo.completeAddress,
        phoneNumber:contactInfo.phoneNumber,
        location:contactInfo.location ,
        email: contactInfo.email}],
        {session}
    ) ;

            //If successful, it returns the created document.
        //If unsuccessful (for example, validation fails or database operation fails),
        // //it throws an error and execution moves to the catch block. 

        [hotel] = await Hotel.create(
            [{
        city,
        aminities ,
        photos,
        active,
        contactInfo: contactInformation._id
        }],
        {session}
    );
    });
        return res.status(201).json({"message":"Hotel created successfully"}, hotel);


}catch(error){
   console.log(error);
         return res.status(500).json({"message":"Failed to create hotel"});
 
}finally{
    if(session){
        await session.endSession();
    }
    
}
}

