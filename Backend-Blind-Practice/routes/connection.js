const { Router } = require("express");
const { userAuth } = require("../middleware/userAuth");
const { ConnectionRequestModel } = require("../model/connection");
const connectionRouter = Router();

connectionRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    const loggedinUserId = req.user._id;
    const fromUserId = loggedinUserId;
    const { toUserId, status } = req.params;
    console.log(fromUserId);
    console.log(toUserId);
    console.log(status);
    //now check how to stop same connection request twice and connection sent or recived both

    try {
      const sameRequest=await ConnectionRequestModel.findOne({
        $or:[
            {
                toUserId,
                fromUserId
            },{
                toUserId:fromUserId,
                fromUserId:toUserId
            }
        ]
      })//searching in DB that it exist or not in DB 
      console.log(sameRequest);// checking below condition
      if(sameRequest){
        return res.send("connection req alredy exist in DB ")
      }
      if(toUserId==fromUserId){
        return res.send("connection req can not sent to your self")
      }
      const response = await new ConnectionRequestModel({
        //new connection request
        fromUserId,
        toUserId,
        status,
      }); //save the connection request
      const data = await response.save();
      console.log(data);
      res.status(201).json({
        msg: "Connection req sent ",
      });
    } catch (err) {
      res.status(401).send(err.message)
    }
  }
);

module.exports = {
  connectionRouter,
};
