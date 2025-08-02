const array=[1,5,3,8,6,86,53,5,3,5,68,5];
//find the sum of all the element of an array
function sum(array){
    let sum=0;
    for(let i=0;i< array.length;i++){
        sum=sum+array[i]
    }
    return sum
}
console.log(sum(array));
console.log(array.length)