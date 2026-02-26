let arr = ['ram', 'laksman', 'bharat', 'shatrughan', 'hanuman', 'sita',];
// using for loop with single statement
arr.forEach((ele) => {
    console.log(ele);
})

// using for loop with multiple statement
arr.forEach((ele, index) => {
    console.log(index, ele);
})