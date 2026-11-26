// class Bad { 
//     constructor(a) {} 
//     constructor(b) {} 
// }

// class Good {
//     constructor(a) {} 
//     constructor(a, b) {} 
// }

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

// instance of the class
let cred = new Credentials("admin", "#scret_key_1234");
console.log(cred.user);
console.log(cred.getAPI());
// console.log(cred.#apiKey); --- IGNORE ---