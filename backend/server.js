
const express = require("express");
const mongoose = require("mongoose");
const cors =require("cors");
const app = express();
//Middleware
app.use(cors());
app.use(express.json());
//MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/StudentDB")
.then(()=>{
    console.log("MongoDB Connected Successfully");
})
.catch((err)=>{
    console.log("MongoDB Connection Error:",err);
});
//Student Schema
const studentSchema=new mongoose.Schema({
name: String,
email: String,
course: String
});
//Student Model
const Student=mongoose.model("student",studentSchema);
//POST API
app.post ("/add-student",async(req,res)=>{
    try{
        const student=new Student({
            name:req.body.name,
            email:req.body.email,
            course:req.body.course
        });
        await student.save();
        res.status(201).json({
            message:"Student Added Successfully!",
            student:student
        });

    }catch (error){
        res.status(500).json({
            message:"Error saving student"
        });
    }
});
//Server Start
app.listen(5000,()=>{
    console.log("Server running on port 5000");
});