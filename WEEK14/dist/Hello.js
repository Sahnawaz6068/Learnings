"use strict";
let a = "Sahnawaz";
console.log(a);
//Define function
function greet1(user) {
    console.log("hello" + user.name);
}
;
//user 
let user1 = {
    name: "Sahnawaz",
    age: 21,
    lastName: "Hussain"
};
//or 
// let user2:{
//     firstName:string,
//     lastName:string,
//     email:string
// }={
//     firstName:"Sahnawaz",
//     lastName:"Hussain",
//     email:"sahnawaz@gmail.com"
// }
greet1(user1);
//Function call
greet1({
    name: "Sahnawaz",
    age: 21,
    lastName: "Hussain"
});
let user0 = {
    firstName: "Sahnawaz",
    lastName: "Hussain",
    email: "sahnawaz@123"
};
console.log(user0);
// function Todo(prop:ToDoInput){
//     return<>
//     <Todo todo={{
//         title:"Do dsa",
//         description:"Do dsa in javascript with sanket singh",
//         done:false
//     }},
//     lastDoneAt={new Date()} />
//     </>
// }
