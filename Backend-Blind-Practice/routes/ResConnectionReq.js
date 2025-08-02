const {Router}=require("express");
const { ConnectionRequestModel } = require("../model/connection");
const { userAuth } = require("../middleware/userAuth");

const resConnectionReq=Router();

resConnectionReq.post("/request/review/:status/:requestId",userAuth,async (req,res)=>{
    const loggedinUser=req.user;
    const loggedinUserId=loggedinUser._id;
    const {requestId,status}=req.params;
    // const AllowedStatus=["accepted","rejected"];
    // const Status=AllowedStatus.includes(status);
//fetxh only those connection req which has status interested AND RECIVE TO LOGGEDIN UESR
    try{
        const request=await ConnectionRequestModel.findOne({
            _id:requestId,
            toUserId:loggedinUserId,
            // status:"interested"
        })
        console.log(request);
        if(!request){
            return res.status(400).send("connection req not found");
        }
        //if connection req found then set status to updated status
        request.status=status;
        const UpdatesResponse=await request.save();
        res.send(UpdatesResponse)
    }catch(err){
        res.status(401).send(err.message)
    }
});

module.exports={
    resConnectionReq
}