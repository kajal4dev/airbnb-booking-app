import express from "express";
import dbConnect from "./config/dbConnect.js";
import dotenv from "dotenv";
import apiRoute from "./router/index.js";
import { errorMiddleware } from "./middleware/errorMiddleWare.js";

dotenv.config();

const app =express();
app.use(express.json());
await dbConnect();

app.use("/api/v1",apiRoute);
app.use(errorMiddleware);
const PORT =process.env.PORT ||3000;

app.listen(PORT,()=>{
    console.log(`listen on port ${PORT} successfully`);
})