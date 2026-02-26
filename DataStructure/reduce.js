// reduce method
let arr = [2,4,6,8,10];

// let sum = arr.reduce((acc, curr) => acc + curr);
// console.log(sum); // 30

//  using other way
let sum = arr.reduce((acc, curr) => {
    console.log(`acc: ${acc}, curr: ${curr}`);
    return acc + curr;
}, 0);
console.log(sum); // 30