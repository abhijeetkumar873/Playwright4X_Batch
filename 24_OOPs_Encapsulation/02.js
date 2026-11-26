class Car {
        #engine; // #private
        constructor(name, engineName) {
        this.name = name;
        this.#engine = engineName;
    }
    getEngine() {
        return this.#engine;
    }
    setEngine(nameEngine) {
        this.#engine = nameEngine;
    }


}

let tesla = new Car("Tesla", "V8");
console.log(tesla.getEngine());
tesla.setEngine("V9");
console.log(tesla.getEngine());

// Encapsulation is a way to restrict access to certain properties and methods of an object. 
// In this example, the `#engine` property is private and can only be accessed through the `getEngine` and `setEngine` methods. 
// This allows for better control over how the property is accessed and modified, ensuring that it cannot be changed directly from outside the class.