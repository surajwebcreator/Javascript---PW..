let arr = [6,8,0,1,2,3,4,5,6,7,8,9];

// use of every() method : 
// every() method checks if all elements in an array pass a test (provided as a function)
// it returns a boolean value (true or false)

let check = arr.every((val) => val % 2 === 0);
console.log(check); // false