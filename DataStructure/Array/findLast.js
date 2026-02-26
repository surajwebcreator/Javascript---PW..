let arr = [1,4,3,5,6];

let CheckLastEven = arr.findLast((ele, index) => {
    if(ele %2==0) return true;
})

console.log(CheckLastEven)