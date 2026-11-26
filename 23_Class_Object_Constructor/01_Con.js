class Credentials{

    // Private field

    #apiKey;
    
    constructor(user,key){
        this.user = user;
        this.#apiKey = key;
    }
    getAPI(){
        return this.#apiKey;
    }
}

let cred = new Credentials("admin", "#scret_key_1234");
console.log(cred.user);
console.log(cred.getAPI());
//console.log(cred.#apiKey); // This will throw an error because #apiKey is private

// Summary: In this code, we define a class called `Credentials` that has a private field `#apiKey`. 
// The constructor initializes the `user` and `#apiKey` properties. The `getAPI` method allows access to the private `#apiKey`. 
// When we create an instance of the class and try to access the private field directly, it throws an error, demonstrating the encapsulation feature of private fields in JavaScript classes.