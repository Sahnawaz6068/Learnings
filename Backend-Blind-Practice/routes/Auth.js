const {Router}=require("express");
const { validateSignupdata } = require("../utils/validation");
const { UserModel } = require("../model/user");
const bcrypt =require("bcrypt");
const jwt=require("jsonwebtoken")
const { hash } = require("bcrypt");
const SECRET_KEY="Sahnawaz@123"
const validator=require("validator");
const { userAuth } = require("../middleware/userAuth");
const authRouter=Router();

authRouter.post("/signup",async (req,res)=>{
    const { firstName, lastName, password, email, age,gender,about, } = await req.body;
    const hashPassword=await bcrypt.hash(password,10);
    console.log(hashPassword)
    validateSignupdata(req);
    try{
        const user=await new UserModel({
            firstName,lastName,email,age,password:hashPassword,gender,about
        })

        const saveUser=await user.save();
        console.log(saveUser);

        res.status(200).send("user signup sucessfully"+user)
    }catch(err){
        console.log(err);
        res.status(400).send("something went wrong!!!!!!!!1"+err)
    }
})

authRouter.post("/login",async (req,res)=>{
    const {email,password}=req.body;
    const emailValidation=validator.isEmail(email);
    if(!emailValidation){
        throw new Error("Email is not valid");
    }
    try{
        const response=await UserModel.findOne({email});
        const hashPassword=response.password;
        const passwordResponse= bcrypt.compare(password,hashPassword);
        console.log(passwordResponse);
        const userId=response._id;
        const token= jwt.sign({
            userId
        },SECRET_KEY)
        console.log(token);
        res.cookie("token",token);
        res.send(
            "user login sucessfully"+response
        )
        
    }catch(err){
        res.status(400).send("login error"+err)
    }
})

authRouter.post("/logout",userAuth,async (req,res)=>{
    res.cookie("token",null,{
        expires:new Date(Date.now())
    });
    res.json("logout!!")
})

module.exports={
    authRouter
}