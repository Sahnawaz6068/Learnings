import express from 'express';
import { PrismaClient } from '../generated/prisma'
import 'dotenv/config';
const PORT=process.env.PORT||4000;
const app=express();
const client=new PrismaClient();

app.get("/",(req,res)=>{
    res.json({
        msg:"everything is just okey"
    })
})

app.get('/todo/:id',async (req,res)=>{
    const id=req.params.id;
  const user=await client.user.findFirst({
        where:{
            id:parseInt(id)
        },
        include:{
            todos:true
        }
    })
    
    console.log({user});
    console.log(user?.todos);
    res.json({
        msg:{user}
    })
    
})

/*
await client.user.create({
    data:{
        userName:"AjadKhan2",
        password:"Sahnawaz@123",
        city:"Patna",
        age:21
    }
})
*/

app.listen(PORT,()=>{
    console.log("App is runningon port"+PORT)
})

