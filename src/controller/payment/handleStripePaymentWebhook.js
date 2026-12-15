import Booking from "../../model/Booking.model.js";
export const handleStripePaymentWebhook =async(req,res)=>{
    try{
        //check the condition and update bookingData object

        const{bookingId,...bookingData}=req.body;
    
        if(bookingData.paymentStatus === "confirm"){
            bookingData.status= "confirm";
        }
        const booking = await Booking.findByIdAndUpdate(
            bookingId,
            bookingData,
            {
                new:true,
                runValidators:true
            }
        )
        if(!booking){
            return res.status(400).json({message:"Booking not found.Failed to update booking"});
        }
        return res.status(200).json({message:"booking updated successfully "});

    }catch(error){
console.log(error);
            return res.status(500).json({message:"Internal server error"});

    }
}