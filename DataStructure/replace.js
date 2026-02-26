let str = "apple, apple, apple";
let newstr = str.replace('apple', 'banana');
console.log(newstr); // Output: "banana, apple, apple"

//  //g using this global for replace all 
// To replace all occurrences of "apple" with "banana", you can use a regular expression with the global flag:
let newstrAll = str.replace(/apple/g, 'mango');
console.log(newstrAll); // Output: "mango, mango, mango"
