// Compile Time Polymorphism in JavaScript is achieved through method overloading. 
// However, JavaScript does not support method overloading in the traditional sense like some other programming languages (e.g., Java or C++). 
// Instead, you can achieve similar behavior by using default parameters or by checking the number and types of arguments passed to a function.

// Example of Compile Time Polymorphism using default parameters
function greet(name = "Guest") {
    console.log("Hello, " + name + "!");
}

greet(); // Output: Hello, Guest!
greet("Alice"); // Output: Hello, Alice!


// Example of Compile Time Polymorphism using argument checking
function add(a, b) {
    if (typeof a === "number" && typeof b === "number") {
        return a + b;
    } else {
        throw new Error("Both arguments must be numbers");
    }
}

//add(5, 10); // Output: 15
// add("5", "10"); // Throws an error
console.log(add(5, 10)); // Output: 15
console.log(add(5, "10")); // Throws an error: Both arguments must be numbers


// Note: In JavaScript, method overloading is not natively supported, but you can achieve similar functionality through techniques like default parameters and argument checking as shown above.

