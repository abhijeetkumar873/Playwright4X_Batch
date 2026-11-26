class BaseTest {
    setup() {
        console.log("Base: open browser");
    }
}
class APIPage extends BaseTest{
    
    setup() {
        console.log("APITest: open browser");
    }
}
let btest = new BaseTest();
let test = new APIPage();
test.setup();
btest.setup();

// Run Time Polymorphism in JavaScript is achieved through method overriding.

// In this example, the `setup` method in the `APIPage` class overrides the `setup` method in the `BaseTest` class. 
// When we call `test.setup()`, it invokes the overridden method in the `APIPage` class, demonstrating runtime polymorphism.

// Example of Run Time Polymorphism using method overriding

class Animal {
    speak() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog barks");
    }
}
class Cat extends Animal {
    speak() {
        console.log("Cat meows");
    }
}

class Cow extends Animal {
    speak() {
        console.log("Cow moos");
    }
}

let animal1 = new Dog();
let animal2 = new Cat();
let animal3 = new Cow();

let animals = [animal1, animal2, animal3];

animals.forEach(animal => animal.speak());

// Output:
// Dog barks
// Cat meows
// Cow moos

// In this example, we have a base class `Animal` with a method `speak`. 
// The derived classes `Dog`, `Cat`, and `Cow` override the `speak` method to provide their own implementation. 
// When we call the `speak` method on each animal object, the appropriate overridden method is invoked, demonstrating runtime polymorphism.