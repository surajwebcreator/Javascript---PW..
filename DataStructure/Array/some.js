let marks = [45, 67, 89, 34, 56, 78, 32, 90, 100];

// in single line
// let ispass = marks.some((mark) => mark < 33);
// console.log(ispass);

// in multi line
let ispass = marks.some((mark) => {
    if (mark > 33) {
        return true;
    }else return false;
});
console.log(ispass);
