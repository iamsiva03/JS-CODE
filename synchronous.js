// Synchronous function that takes a callback
function multiply(a, b, callback) {
  const result = a * b;
  callback(result); // execute callback immediately
}

// Callback function
function printResult(value) {
  console.log("The result is: " + value);
}

// Using the synchronous callback
multiply(5, 3, printResult);
