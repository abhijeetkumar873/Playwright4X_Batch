// Callback function example
function greet(name, callback) {
    console.log("Hello, " + name + "!");
    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet("Alice", sayGoodbye);

// Output:
// Hello, Alice!
// Goodbye!

// Example of using an anonymous function as a callback
greet("Bob", function() {
    console.log("See you later!");
});

// Output:
// Hello, Bob!
// See you later!

// Example of using an arrow function as a callback
greet("Charlie", () => {
    console.log("Take care!");
});

// Output:
// Hello, Charlie!
// Take care!

// Example of using a callback with an array method
const numbers = [1, 2, 3, 4, 5];
numbers.forEach((number) => {
    console.log(number * 2);
});
// Output:
// 2
// 4
// 6
// 8
// 10

// Example of using a callback with setTimeout
setTimeout(() => {
    console.log("This message is displayed after 2 seconds.");
}, 2000);

// Output (after 2 seconds):
// This message is displayed after 2 seconds.

// Example of using a callback with an event listener
// document.getElementById("myButton").addEventListener("click", () => {
//     console.log("Button was clicked!");
// });
// Output (when the button is clicked):
// Button was clicked!


// Example of using a callback with a promise
function fetchData(callback) {
    setTimeout(() => {
        const data = { id: 1, name: "John Doe" };
        callback(data);
    }, 1000);
}

fetchData((data) => {
    console.log("Data received:", data);
});
// Output (after 1 second):
// Data received: { id: 1, name: "John Doe" }