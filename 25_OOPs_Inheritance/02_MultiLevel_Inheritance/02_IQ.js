// Multi-Level Inheritance Example

class GrandFather{
    eat(){
        console.log("Hi eating")
    }
    sleep(){
        console.log("Hi sleeping")
    }
    walk(){
        console.log("Hi walking")
    }
}
class Father extends GrandFather{
    eat(){
        console.log("Hi eating")
    }
    sleep(){
        console.log("Hi sleeping")
    }
    walk(){
        console.log("Hi walking")
    }
    job(){
        console.log("Hi job")
    }
}

class Son extends Father{
    eat(){
        console.log("Hi eating")
    }
    sleep(){
        console.log("Hi sleeping")
    }
    study(){
        console.log("Hi studying")
    }
}
console.log("Multi-Level Inheritance Example Son class");
let s = new Son();
s.eat();
s.sleep();
s.study();
s.walk();
s.job();

console.log("Multi-Level Inheritance Example Father class");
let f = new Father();
f.eat();
f.sleep();
f.walk();
f.job();