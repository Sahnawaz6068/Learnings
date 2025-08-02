const mongoose=require("mongoose");
const validator=require("validator");

const UserSchema=new mongoose.Schema({
    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        unique:true,
        validat(value){
           const emailcheck= validator.isEmail(value);
           if(!emailcheck){
                throw new Error("somethinf went wrong "+value)
           }
        }
    },
    password:{
        type:String
    },
    gender:{
        type:String,
        validate(value){
            if(!["male","female","other"].includes(value)){
                throw new Error("enter valid gender")
            }
        }
    },
    age:{
        type:String
    },
    skill:{
        type:String
    },
    about:{
        type:String
    }
})

const UserModel=mongoose.model("user",UserSchema);

module.exports={
    UserModel
}