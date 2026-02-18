// Function with an asynchronous callback
function fetchData(callback) {
  console.log("Fetching data...");
  setTimeout(() => {
    const data = { name: "Alice", age: 25 };
    callback(data); // call the callback after 2 seconds
  }, 2000);
}

// Callback function
function displayData(data) {
  console.log("Data received:", data);
}

// Using the asynchronous callback
fetchData(displayData);

console.log("This logs before the data is received.");
