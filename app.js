import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './src/config/db.js';

const app = express();
app.use(express.json());
const port = process.env.PORT || 4500;

const startServer = async()=>{
    try {
        await connectDB();
        app.on("error",(error)=>{
            console.log("Error!");
            throw error;
        });
        app.listen(port, ()=>{
            console.log(`Server running on ${port}!`);
        })
    } catch (error) {
        console.error("Connection Failed!",error);
    }
}
startServer();


