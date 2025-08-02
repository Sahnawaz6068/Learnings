"use strict";
let x = 25;
console.log(x);
function sumOfAge(user1, user2) {
    return user1.age + user2.age;
}
const user1 = {
    name: "Sahnawaz",
    age: 21
};
const user2 = {
    name: "Zeeshan",
    age: 6
};
const sum = sumOfAge(user1, user2);
console.log(sum);
const displayUserProfile = (user) => {
    console.log(user.name);
    console.log(user.about);
};
const Admin1 = {
    name: "Sahnawaz",
    age: 21,
    about: "I am admin ha ha ha ..",
};
displayUserProfile(Admin1);
const UpdateUserProfile = (user) => {
    console.log(user.name);
    console.log(user.about);
};
const Admin2 = {
    name: "Zeeshan",
    // about:"Here we are Updating the user Profile"
};
UpdateUserProfile(Admin2);
const userA = {
    name: "Ajad",
    age: 21
};
//One more way
const UserB = {
    name: "Raman",
    age: 21
};
// UserB.name="Lolu Singh"
// UserB.age=25
// userA.name="Jishan";
userA.age = 25;
console.log(userA);
console.log(UserB);
