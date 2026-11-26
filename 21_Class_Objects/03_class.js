// with constant variable
const person = {
  name: "John",
  age: 30,
  rollNo: 101,
  phoneNo: "1234567890"
};  
console.log(person.name); // Output: John
console.log(person.age); // Output: 30
console.log(person.rollNo); // Output: 101
console.log(person.phoneNo); // Output: 1234567890


// with let variable
let person1 = {
  name: "Jane",
  age: 25,
  rollNo: 102,
  phoneNo: "1234567821"
};
console.log(person1.name); // Output: Jane
console.log(person1.age); // Output: 25
console.log(person1.rollNo); // Output: 102
console.log(person1.phoneNo); // Output: 1234567821


// with var variable
var person2 = {
  name: "Alice",
  age: 35,
  rollNo: 103,
  phoneNo: "1234567832"
};
console.log(person2.name); // Output: Alice
console.log(person2.age); // Output: 35
console.log(person2.rollNo); // Output: 103
console.log(person2.phoneNo); // Output: 1234567832

// Difference between const, let, and var in JavaScript:
// 1. Scope:
//    - const and let have block scope, meaning they are only accessible within the block they are defined in.
//    - var has function scope, meaning it is accessible throughout the function it is defined in.

// 2. Reassignment:
//    - const variables cannot be reassigned after their initial assignment.
//    - let and var variables can be reassigned to new values.

// 3. Hoisting:
//    - var variables are hoisted to the top of their scope and initialized with undefined.
//    - let and const variables are also hoisted, but they are not initialized, leading to a "temporal dead zone" until they are declared.

// 4. Redeclaration:
//    - var variables can be redeclared within the same scope.
//    - let and const variables cannot be redeclared within the same scope.

// 5. Use Cases:
//    - Use const when you want to declare a variable that should not be reassigned.
//    - Use let when you need a variable that can be reassigned and has block scope.
//    - Use var when you need a variable that has function scope and can be redeclared (though it's generally recommended to avoid using var in modern JavaScript).

// Summary:
// - const: Block-scoped, cannot be reassigned, cannot be redeclared.
// - let: Block-scoped, can be reassigned, cannot be redeclared.
// - var: Function-scoped, can be reassigned, can be redeclared.