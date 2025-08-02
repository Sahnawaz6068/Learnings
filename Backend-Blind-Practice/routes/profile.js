const { Router } = require("express");
const { userAuth } = require("../middleware/userAuth");
const { validProfileData } = require("../utils/validation");
const { UserModel } = require("../model/user");
const ProfileRouter = Router();
const bcrypt=require("bcrypt")

ProfileRouter.get("/profile", userAuth, async (req, res, next) => {
  const user = req.user;
  // userAuth(req); this is middleware so put it in the position of middleware
  res.send("hello check" + user);
});

ProfileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  const loggedinUser = req.user;
  validProfileData(req);

if (!validProfileData(req)) { 
    return res.status(400).json({ message: "Invalid fields in request" });
}
  try {
    Object.keys(req.body).forEach((key) => (loggedinUser[key] = req.body[key]));
    await loggedinUser.save();
    res.status(200).send("user updated successfully");
  } catch (err) {
    res.status(400).send("something went wrong during edit the user");
  }
});

ProfileRouter.patch("/profile/password",userAuth,async (req,res)=>{
    const otp=req.body;
    if(!otp=="Sahnawaz@123"){
        throw new Error("Otp not valid")
    }
    const newPassword=req.body.password;
    console.log(newPassword);
    const hashedPassword=await bcrypt.hash(newPassword,10);
    const id=req.user._id;
    console.log(id);
    try{
        const updateResponse=await UserModel.findByIdAndUpdate(id,
            { password: hashedPassword },
            { new: true })
            res.send(updateResponse)
    }catch(err){
        res.status(400).send(err)
    }
   
})

module.exports = {
  ProfileRouter,
};
