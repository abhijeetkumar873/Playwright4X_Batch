// Arrow function annotations
const multiply = (a: number, b: number): number => a * b;

const divide = (a: number, b: number): number => {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
};

console.log(multiply(5, 3)); // Output: 15
console.log(divide(10, 2)); // Output: 5

// Object annotations
let user: { name: string; age: number } = {
    name: "John",
    age: 30
};

console.log(user.name); // Output: John
console.log(user.age); // Output: 30

function sayHello(msg: string): void {
    console.log(msg);
}
console.log(sayHello("Hello, TypeScript!")); // Output: Hello, TypeScript!

// Function annotations
function greet(name: string): string {
    return `Hello, ${name}!`;
}
console.log(greet("Pramod")); // Output: Hello, Pramod!