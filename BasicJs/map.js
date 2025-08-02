const arr=[1,2,3,4,5];

function double(x){
    return x*2;
}
const output=arr.map(double);
console.log(output);
const arr2=[2,3,4,5,6];
function triple(x){
    return x*3;
}
const arr2Output=arr2.map(double);
console.log(arr2Output);

//convert it to the binary
function binary(x){
    return x.toString(2)
}
const toBinary=arr2.map(binary);
console.log("To the binary of arr2:"+toBinary);
const toBinaryOfArr1=arr.map(binary);
console.log("Converted to binary of arr1"+toBinaryOfArr1);
//also convert it ot array function
const to4Multiple=arr.map((x)=>x*4);
console.log(to4Multiple);
