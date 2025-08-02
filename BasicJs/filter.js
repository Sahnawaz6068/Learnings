//Filter -->find odd number from array
const array=[1,5,3,8,6,86,53,5,3,5,68,5];
function isodd(x){
    return x%2 //return x%2=>even%2==0 false not return || odd%2!=0 -->return act as true
}
//x%2=0 means false when output is 0 means it is even and giving 0 -->false
//when =!0 means true
const odd=array.filter(isodd);
console.log("odd value");
console.log(odd);

const even=array.filter((x)=>{
   return x%2===0
})
console.log("Even array values are");
console.log(even)
//we have to find greater then 4
const greaterThen4=array.filter((x)=>{
    return x>4
})
console.log(greaterThen4)