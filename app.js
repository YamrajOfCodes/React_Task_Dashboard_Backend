import dbConnect from "./Database/DbConnect.js";
import express from "express";
import dotenv from 'dotenv';
import cors from "cors";

dotenv.config();


const app = express();
app.use(express.json());
app.use(cors("*"));


import taskRouter from "./Routes/Task/taskRoutes.js"
app.use("/tasks/api",taskRouter);


dbConnect();

const PORT = process.env.PORT

app.listen(PORT,()=>{
   console.log("server is started"); 
})