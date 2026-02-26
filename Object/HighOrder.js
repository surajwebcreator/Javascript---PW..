// Create and use a higher-order function that creates a multiplier function. Use it to create a double and a triple function.
const createMultiplier = (factor) => {

  // Returns a new function that multiplies its input by the factor

//   return (number) => number * factor;  
return factor;

};
const double = createMultiplier(2);

const triple = createMultiplier(3);


try {
//   console.log("Double: ", double(5));
  console.log("Double: ", double);
//   console.log("Triple: ", triple(5));
} catch (error) {
  console.error("Please read the instructions carefully and try again", error);
}
