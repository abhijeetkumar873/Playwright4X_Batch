// Class Object in JavaScript
class Person {
  constructor(name, age, rollNo, phoneNo) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
    this.phoneNo = phoneNo;
  }

  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
}

// Creating instances of the Person class
const person1 = new Person("John", 30, 101, "1234567890");
const person2 = new Person("Jane", 25, 102, "1234567821");
const person3 = new Person("Alice", 35, 103, "1234567832");

// Accessing properties and methods
console.log(person1.name); // Output: John
console.log(person1.age); // Output: 30
console.log(person1.rollNo); // Output: 101
console.log(person1.phoneNo); // Output: 1234567890
person1.greet(); // Output: Hello, my name is John

console.log(person2.name); // Output: Jane
console.log(person2.age); // Output: 25
console.log(person2.rollNo); // Output: 102
console.log(person2.phoneNo); // Output: 1234567821
person2.greet(); // Output: Hello, my name is Jane

console.log(person3.name); // Output: Alice
console.log(person3.age); // Output: 35
console.log(person3.rollNo); // Output: 103
console.log(person3.phoneNo); // Output: 1234567832
person3.greet(); // Output: Hello, my name is Alice

// Difference between Class and Object in JavaScript:
// 1. Class:
//    - A class is a blueprint or template for creating objects.
//    - It defines the properties and methods that the objects created from it will have.
//    - Classes are defined using the 'class' keyword in JavaScript.
// 2. Object:
//    - An object is an instance of a class.
//    - It has the properties and methods defined in the class.
//    - Objects are created using the 'new' keyword followed by the class name and constructor arguments.