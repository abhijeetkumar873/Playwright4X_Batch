interface Calculator{
    add(a:number,b:number):number;
    subtract(a: number, b: number): number;
}

const calc: Calculator = {
    add: (a,b) => a+b,
    subtract: (a, b) => a - b,
}

let result1 = calc.add(3,4); // 7
let result2 = calc.subtract(10,4); // 6

console.log("Addition Result:", result1);
console.log("Subtraction Result:", result2);