
const cookieParser = require("cookie-parser");
const jwt=require("jsonwebtoken");
const {SECRET_KEY}=require("../utils/constant");
const { UserModel } = require("../model/user");
console.log(SECRET_KEY)
const userAuth=async (req,res,next)=>{
    try{
        const cookies=req.cookies;
        const token=cookies.token;
        if(!token){
            throw new Error("Token not found in cookies");
        }
        const tokenResponse=await jwt.verify(token,SECRET_KEY);
        const Id=tokenResponse.userId;
        const user=await UserModel.findById(Id);
        req.user=user;
        next();
        console.log("middleware hu mai");
       
    }catch(err){
        res.status(400).send("something wrong happan"+err);
    }
}

module.exports={
    userAuth
}