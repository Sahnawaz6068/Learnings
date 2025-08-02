import { PrismaClient } from "../generated/prisma";
import express from "express";
const clint=new PrismaClient();
const app=express();

app.use(express.json());


app.post("/signup",async (req,res)=>{
      await clint.user.create({
        data:{
            username:"sahnawaZeeshanD",
            email:"sahnawaZjlc@GMAILC.COM",
            password:"Sahnawa@1234",
            age:21,
            city:"patna",
        }
    }) 
})

app.post("/todo/:id", async(req,res)=>{
    const userId=parseInt(req.params.id);
    console.log(userId);
      try{
        const response=  await clint.todo.create({
        data:{
            title:"Plese bro Do DSA PLZ",
            description:"I will start DSA from JUNE",
            done:true,
            userId:userId
        }
    } 
)
res.status(200).json({
    response:response
})
      }catch(err){
        res.json({
            err:err
        })
      }
})
 
app.listen(3000);