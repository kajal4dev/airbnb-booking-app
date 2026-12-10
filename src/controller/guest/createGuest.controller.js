import User from "../../model/User.model.js";
import Guest from "../../model/Guest.model.js";

export const createGuest = async(req,res)=>{
try{
    const userId = req.userId;
    const user = await User.findById(userId);

    if(!user){
        return res.status(404).json({message:"user not found"});
    }

    const guest = await Guest.create({
        name:req.body.name,
        gender:req.body.gender,
        userId:userId
    });

    if(guest){
        return res.status(201).json({message:"guest created successfully",guestData:guest});
    }

}catch(error){
    console.log(error);
        return res.status(500).json({message:"Failed to create guest"});

}
}