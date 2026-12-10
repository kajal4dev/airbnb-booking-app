import mongoose from "mongoose";

const contactInfoSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    completeAddress:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }

});

const ContactInfo = mongoose.model("ContactInfo",contactInfoSchema);

export default ContactInfo;