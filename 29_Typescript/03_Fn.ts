function greet(name:string):string {
    return "Hello";
}

function greet2(name:string):number {
    return 123
}

function greet3(name:boolean):boolean {
    return true
}

console.log(greet("Pramod"));
console.log(greet2("Pramod"));
console.log(greet3(true));


// Function with optional parameter
function greet4(name:string, age?:number):string {
    if(age) {
        return `Hello, ${name}! You are ${age}.`;
    }
    return `Hello, ${name}!`;
}

console.log(greet4("Pramod"));
console.log(greet4("Pramod", 25));

// Function with default parameter
function greet5(name:string, age:number = 30):string {
    return `Hello, ${name}! You are ${age}.`;
}
console.log(greet5("Pramod"));
console.log(greet5("Pramod", 25));

// Function with rest parameter
function greet6(name:string, ...hobbies:string[]):string {
    return `Hello, ${name}! Your hobbies are: ${hobbies.join(", ")}.`;
}
console.log(greet6("Pramod", "reading", "swimming", "coding"));