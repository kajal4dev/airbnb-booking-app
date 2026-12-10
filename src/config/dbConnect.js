import mongoose from "mongoose";

const dbconnect = async()=>{
try{
    if(!process.env.MONGO_URL){
        throw new Error("Mongodb url is missisng");
    }

    const connect= await mongoose.connect(process.env.MONGO_URL);

    if(connect){
        console.log("Successfully connected to airbnb database");
    }
    }catch(error){
        console.log("connection error",error.message);
    }

}
export default dbconnect;