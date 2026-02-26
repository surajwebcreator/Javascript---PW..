// opening multiple arrays and flattening them into a single array

let arr = [1,2,[4,5,6],[7,[8,9]],10];

// level 1 flattening
// console.log(arr.flat()); // [1, 2, 4, 5, 6, 7, [8, 9], 10]

// level 2 flattening
console.log(arr.flat(2)) // [1, 2, 4, 5, 6, 7, 8, 9, 10]