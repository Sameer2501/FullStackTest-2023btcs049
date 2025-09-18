import express from 'express';
import connectDB from './config/dbConfig.js';
import dotenv from 'dotenv';    
import contactRoutes from "./routes/contactRoute.js";
import cors from 'cors';
dotenv.config();
const app=express();
connectDB();   
app.use(express.json());
app.use(cors(
    {
        origin:"http://localhost:5173",
    }
));
app.get('/',(req,res)=>{
    res.send("api is running...");
})
app.use('/api',contactRoutes);
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`);
})