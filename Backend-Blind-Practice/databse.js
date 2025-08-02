const mongoose=require("mongoose");
const DbConnect=async ()=>{
    await mongoose.connect("mongodb+srv://nevergiveup6162:pTdkCxtQ4zCinCj1@cluster0.skhui.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/DEVTINDER2")
}
module.exports={
    DbConnect
}