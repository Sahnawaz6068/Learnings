const express = require('express');
const { connect } = require('mongoose');
const { MongooseConnecct, DbConnect } = require('./databse');
const { UserModel } = require('./model/user');
const validator=require("validator");
const { authRouter } = require('./routes/Auth');
const { ProfileRouter } = require('./routes/profile');
const cookieParser=require("cookie-parser");
const { connectionRouter } = require('./routes/connection');
const { resConnectionReq } = require('./routes/ResConnectionReq');
const app=express();

app.use(cookieParser());
app.use(express.json());
//Auth end point
app.use("/",authRouter);
app.use("/",ProfileRouter);
app.use("/",connectionRouter);
app.use("/",resConnectionReq);

app.patch("/update",async (req,res)=>{
    const userId=req.body.userId;
    const data=await req.body;
    try{//find by _id and Update
        const response=await UserModel.findByIdAndUpdate({_id:userId},data,{
            returnDocument:"after",
            runValidators:true
        });
        if(!response){
            throw new Error("something went wrong")
        }
        res.send("user updated sucessfully")
    }catch(err){
        res.status(400).send("Something went wrong during update"+err)
    }
})

const startServer=async ()=>{
    try{
        DbConnect()
        console.log("DataBase connected sucessfully")
        app.listen(3000,()=>{
            console.log("app is listening on port 3000");
        })
    }catch(err){
        console.log("something went wrong during the database connection")
    }
}

startServer();