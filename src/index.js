import express from "express";
import dbConnect from "./config/dbConnect.js";
import dotenv from "dotenv";
import apiRoute from "./router/index.js";
import { errorMiddleware } from "./middleware/errorMiddleWare.js";

dotenv.config();

const app =express();
app.use(express.json());
await dbConnect();

if(!process.env.JWT_ACCESS_SECRATE ||
    !process.env.JWT_REFRESH_SECRATE ||
    !process.env.JWT_ACCESS_EXPIRES_IN ||
    !process.env.JWT_REFRESH_EXPIRES_IN ||
    !process.env.PORT ||
    !process.env.MONGO_URL
){
    throw new Error("Environment variables are missing");
}

app.use("/api/v1",apiRoute);
app.use(errorMiddleware);
const PORT =process.env.PORT ||3000;

app.listen(PORT,()=>{
    console.log(`listen on port ${PORT} successfully`);
})