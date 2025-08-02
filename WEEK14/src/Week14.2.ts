//Address interface
interface Address{
    city:string,
    state:string
}
//user interface
interface User{
    firstName:string,
    lastName:string,
    age:number,
    address:Address
}
//office interface as we can see same code is repeating here
interface Office{
    address:Address
}

const userFirst:User={
    firstName:"Sahnawaz",
    lastName:"hussain",
    age:21,
    address:{
        city:"Patna",
        state:"Bihar"
    }
}

//function to check that user can vote or not
function islegel(user:User):boolean{
   return user.age>18
}

const value=islegel(userFirst);

console.log(value);

// / greet:()=>string,

// let person1:person={
//     names:"Sahnawaz",
//     age:21,
//     greet:()=>{
//         return "hi"
//     }
// }
// let greeting=person1.greet();
// console.log(greeting);
 
//Interface
interface person {
    name:string,
    age:number,
}
// Interface se class means Implementation of interface
//Implementation
class Manager implements person{
    name:string;
    age: number;
    //Constructor
    constructor(name:string,age:number){
        this.name=name
        this.age=age
    }
}

let user=new Manager("Ajad",21);;
console.log(user.name);
//----------------------------------
interface pokimon{
    name:string,
    power:string
}

type pokimonX={
    name:string,
    power:string
}

//Intersection type Example 
type Employee={
    name:string,
    startDate:string
}

type Managers={
    name:string,
    department:string
}

type TeamLead=Employee & Managers;

const T:TeamLead={
    name:"Sahnawaz",
    startDate:"2022",
    department:"Electrical"
}
//Intersrsection mens ye to dono me hai wo hona hi chahiye
//Union Example
type Gooduser={
    name:string,
    gift:string
}

type BadUser={
    name:string,
    ip:string
}

type user=Gooduser|BadUser;

let UserA:user={
    name:"Sahnawaz",
    ip:"916485327886"
}
let UserB:user={
    name:"Sahnawaz",
    gift:"free coin"
}
let UserC:user={
    name:"Sahnawaz",
    ip:"916485327886",
    gift:"free coin"
}
//Unnion:-->ye jo dono me hai usme ka ik se bhi kaam chal jayega

type Admin={
    name:string,
    permissions:string
}
type Users={
    name:string,
    age:number
}

type inputUser=Admin|Users;
//function that take input either user or input and greet them
function greet2(user:inputUser){
    console.log(user.name)
}

// function greet3(user:inputUser){
//     console.log(user.age);
//     console.log(user.permissions)
// }

// function greet4(user:inputUser){
//     console.log(user.name);
//     console.log(user.age);
//     console.log(user.permissions)
// }

//function to find max fom the array
function getMax(nums:number[]){
    let maxValue=0;
    for(let i=0;i<nums.length;i++){
        if(maxValue>nums[i]){
             maxValue
        }
        else{
           maxValue=nums[i]
        }
    }
    return maxValue
}

const max=getMax([1,-2,-3,-5])
console.log(max);
