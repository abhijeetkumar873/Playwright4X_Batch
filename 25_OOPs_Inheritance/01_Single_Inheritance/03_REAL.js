class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(`${this.name} is eating`);
    }
    sleep() {
        console.log(`${this.name} is sleeping`);
    }
    foo() {
        console.log("Hi from Animal class");
    }
}
class Dog extends Animal {
    constructor(name, breed) {
        super(name); //. It is used for the parent constructor.
        this.breed = breed;
    }
    bark() {
        super.foo(); // It is used for the parent method.
        console.log(`${this.name} is barking`);
    }
    foo() {
        console.log("Hi from Dog class");
    }
}
let dog = new Dog("Pusshy", "Golden Retriever");
dog.eat();
dog.sleep();
dog.bark();
dog.foo();
console.log(`Dog's name: ${dog.name}`);
console.log(`Dog's breed: ${dog.breed}`);

class Cat extends Animal {
    constructor(name, color) {
        super(name);
        this.color = color;
    }
    meow() {
        console.log(`${this.name} is meowing`);
    }
}
let cat = new Cat("Whiskers", "Orange");
cat.eat();
cat.sleep();
cat.meow();
console.log(`Cat's name: ${cat.name}`);
console.log(`Cat's color: ${cat.color}`);