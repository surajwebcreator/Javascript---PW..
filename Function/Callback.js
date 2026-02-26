// Callback example

function fetchData(name, callback) {
    console.log(`Fetching data for ${name}...`);
    callback();
}

function processData() {
    console.log("Processing data...");
}

fetchData("Alice", processData);
