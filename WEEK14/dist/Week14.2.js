"use strict";
const userFirst = {
    firstName: "Sahnawaz",
    lastName: "hussain",
    age: 21,
    address: {
        city: "Patna",
        state: "Bihar"
    }
};
//function to check that user can vote or not
function islegel(user) {
    return user.age > 18;
}
const value = islegel(userFirst);
console.log(value);
// Interface se class means Implementation of interface
//Implementation
class Manager {
    //Constructor
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
let user = new Manager("Ajad", 21);
;
console.log(user.name);
const T = {
    name: "Sahnawaz",
    startDate: "2022",
    department: "Electrical"
};
let UserA = {
    name: "Sahnawaz",
    ip: "916485327886"
};
let UserB = {
    name: "Sahnawaz",
    gift: "free coin"
};
let UserC = {
    name: "Sahnawaz",
    ip: "916485327886",
    gift: "free coin"
};
//function that take input either user or input and greet them
function greet2(user) {
    console.log(user.name);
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
function getMax(nums) {
    let maxValue = 0;
    for (let i = 0; i < nums.length; i++) {
        if (maxValue > nums[i]) {
            maxValue;
        }
        else {
            maxValue = nums[i];
        }
    }
    return maxValue;
}
const max = getMax([-1, -2, -3, -5]);
console.log(max);
