let arr = [3,0,8,2,0,,0,0,1,0,8,9,0];

let zero = 0;
let NumberAboveZero = arr.filter((ele) => {
    if(ele >0) return true;
    else zero++;
})

console.log(NumberAboveZero)

//  just for testing myself, 
// console.log(NumberAboveZero.concat(new Array(zero).fill(0)))
// console.log('zeros are - ', zero)