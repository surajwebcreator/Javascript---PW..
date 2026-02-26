// function hello(first_name, callback) {
//     // console.log('Hello, ');
//     console.log(first_name);
//     callback();
// }

// hello('kmal', hello);

// another example of callback function

function hello(first_name, callback) {
    console.log('Hello, ' + first_name);
    callback();
}   

function bye() {
    console.log('Goodbye!');
}

hello('kmal', bye);