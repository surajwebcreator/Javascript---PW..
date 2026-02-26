// IIFE -: Immediately Invoked Function Expression
(function () {
    console.log("This is an IIFE");
})(); // The parentheses at the end invoke the function immediately

// IIFE with parameters
(function (name) {
    console.log("Hello, " + name + "!");
})("Alice"); // The argument "Alice" is passed to the IIFE

(function(a,b){
    let sum = a + b;
    console.log("This is an IIFE without parameters -> ", sum);
})(3,4);