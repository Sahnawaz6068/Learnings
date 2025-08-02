let x:number=25;
console.log(x);
interface user{
    name:string,
    age:number
}

function sumOfAge(user1:user,user2:user){
    return user1.age+user2.age
}

const user1:user={
    name:"Sahnawaz",
    age:21
}
const user2:user={
    name:"Zeeshan",
    age:6
}

const sum=sumOfAge(user1,user2);
console.log(sum);
//________________________________________________________________________________________________
interface Admin {
    name:string,
    age:number,
    access:boolean,
    about:string,
    session:Date
}

type ProfileData=Pick <Admin,'name'|'age'|'about'>

const displayUserProfile=(user:ProfileData)=>{
    console.log(user.name);
    console.log(user.about)
}

const Admin1:ProfileData={
    name:"Sahnawaz",
    age:21,
    about:"I am admin ha ha ha ..",
}

displayUserProfile(Admin1);
//__________________________________________________________________________________________________________________________________________________

type UpdateProfileData=Partial <ProfileData>;//yaha ProfileData Pick ka Optional use hoga name ho bi sakta hai nahi bhi same for age and about

const UpdateUserProfile=(user:UpdateProfileData)=>{
    console.log(user.name);
    console.log(user.about)
}

const Admin2:UpdateProfileData={
    name:"Zeeshan",
    // about:"Here we are Updating the user Profile"
}
UpdateUserProfile(Admin2);

//Read Only Property
interface Userx {
    readonly name:string,
    age:number
}

const userA:Userx={
    name:"Ajad",
    age:21
}

//One more way
const UserB:Readonly<Userx>={
    name:"Raman",
    age:21
}
// UserB.name="Lolu Singh"
// UserB.age=25

// userA.name="Jishan";
userA.age=25;
console.log(userA);
console.log(UserB)