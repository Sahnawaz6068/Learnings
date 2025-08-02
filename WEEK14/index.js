"use strict";
let x = 1;
// x="Sahnawaz" -->This line give us error that x not a string it is number
console.log(x);
let y = 1; //-->A/C to this y is number or string 
y = "Sahnawaz";
console.log(y);
//write a function that greet a user given their first name
let name1 = "Sahnawaz";
function greet(name1) {
    console.log("Good Morning" + name1);
}
greet("Zeeshan");
let z;
z = "sahnawaz";
z = 123;
z = true;
//write a function that calculate sum of two function
function sum(a, b) {
    return a + b;
}
const result = sum(2, 5);
console.log(result);
//write a function which check isLeagal,take age as input and return boolean
function isLeagal(age) {
    if (age >= 18) {
        return true;
    }
    else {
        return false;
    }
}
const response = isLeagal(22);
console.log(response);
//take function as an argument and call that function after 1 sec
function delayCall(fn) {
    setTimeout(fn, 2000);
}
const func = function hero() {
    console.log("hello ");
};
delayCall(func);
