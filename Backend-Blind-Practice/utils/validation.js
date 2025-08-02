const validator=require("validator");
const validateSignupdata=(req)=>{
    const {firstName,lastName,email,password,skill,about,age,gender}=req.body;
    if(!firstName||!lastName){
        throw new Error("Plese enter name");
    }else if(!validator.isEmail(email)){
        throw new Error("Enter valid email")
    }else if(!validator.isStrongPassword(password)){
        throw new Error("enter strong password")
    }else if(!skill||!about||!age||!gender){
        throw new Error("Enter all the requires field")
    }
}

const validProfileData=(req)=>{
    const allowdUpdateList=[
        "firstName",
        "lastName",
        "gender",
        "age",
        "about",
        "skill"
    ]
    console.log(req.body);//Input se aaya sara data
    //check karenge sara aaya ki nahi
    const isEditAllow=Object.keys(req.body).every((field)=> allowdUpdateList.includes(field)
    )
    return isEditAllow
}

module.exports={
    validateSignupdata,
    validProfileData
}