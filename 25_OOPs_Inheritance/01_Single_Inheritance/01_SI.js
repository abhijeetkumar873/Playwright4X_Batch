class Father{
    eat(){
        console.log("Hi eating")
    }
}
class Son extends Father{
    walk(){
        console.log("Hi walking")
    }
}

const s = new Son();
const f = new Father();
s.walk()
s.eat();

f.eat();
//f.walk();


// Example 2
class Father1{
    eat(){
        console.log("Hi eating")
    }
}
class Son1 extends Father1{
    walk(){
        console.log("Hi walking")
    }
    study(){
        console.log("Hi studying")
    }
   play(){
    console.log("Hi playing")
   }
}

const s1 = new Son1();
s1.walk()
s1.eat();
s1.study();
s1.play();