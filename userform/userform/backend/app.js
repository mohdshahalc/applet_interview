 import express from "express";
import cors from "cors";
import mongoose from "mongoose";
const app=express();


const PORT=5000;


mongoose.connect('mongodb://localhost:27017/userForm').then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{       
    console.error('Error connecting to MongoDB:', err);     
});

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
});

const User=mongoose.model('User',userSchema);

app.use(cors());
app.use(express.json());    


app.post('/submit',async(req,res)=>{    
    try{
        const {name,email,password}=req.body;
        const newUser=new User({name,email,password});
        await newUser.save();
        res.status(200).json({message:'User data saved successfully'});
    }catch(err){
        console.error('Error saving user data:',err);
        res.status(500).json({message:'Internal server error'});
    }   
});




app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});