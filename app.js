import express from 'express';
import DataRouter from "./routes/data.js";
const app=express();

app.use(express.json());
app.use("/GET",DataRouter)

app.listen(3000,(req,res)=>{
   console.log("server is running")
})