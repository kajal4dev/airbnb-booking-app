import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowerCase:true,
        match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type:String,
        required:true ,
        select:false //your password cannot be accessable easily means if any user do select query on user table it will not get password 
    },
    role:{
        type:String,
        default:"guest",
        required:true
    }
},
{timestamps:true}
);

const User = mongoose.model("User",userSchema);
export default User;