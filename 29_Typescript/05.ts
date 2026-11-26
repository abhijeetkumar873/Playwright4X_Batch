function infiniteLoop(): never {
    while (true) { }
}

// never - function never returns (throws or infinite loop)

function throwError(message: string): never {
    throw new Error(message);
}
console.log(throwError("This is an error message.")); // Output: Error: This is an error message.