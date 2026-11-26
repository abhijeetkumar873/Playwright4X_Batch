// EXAMPLE 01

class Person {
    // Attributes | Instance variables |  Data members | Properties
    #name;
    #age;
    #rollNo;
    #phoneNo;
    constructor(name, age, rollNo, phoneNo) {
        this.#name = name;
        this.#age = age;
        this.#rollNo = rollNo;
        this.#phoneNo = phoneNo;
    }
    // Behaviour | Methods | Members Functions |
    eat() {
        console.log(`${this.#name} is eating food.`);
    }

    // object -> pramod
    sleep() {
        console.log(`${this.#name} is sleeping.`);
    }
    PersonDetails() {
        console.log(`Name: ${this.#name}, Age: ${this.#age}, Roll No: ${this.#rollNo}, Phone No: ${this.#phoneNo}`);
    }
}

const pramod = new Person("Pramod", 25, 101, "1234567890");
pramod.eat();
pramod.sleep();
pramod.PersonDetails();

const abhijeet = new Person("Abhijeet",30, 102, "1234567821");
abhijeet.eat();
abhijeet.sleep();
abhijeet.PersonDetails();