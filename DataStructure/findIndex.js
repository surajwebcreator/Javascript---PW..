let arr = [7,4,3,5,6,8,9,1,2];

// we want to find first even number index

let firstevenindex = arr.findIndex((ele) => ele % 2 === 0);

console.log(firstevenindex); // 1


// we want to find last index of even number

let lastindex = arr.findLastIndex((ele) => ele % 2 === 0);

console.log(lastindex); // -1 (lastIndexOf does not work with a callback function, it only works with a specific value)