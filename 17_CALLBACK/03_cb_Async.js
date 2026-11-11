// Example of using a callback with an asynchronous operation
function asyncOperation(callback) {
    setTimeout(() => {
        const result = "Async operation completed";
        callback(null, result);
    }, 1000);
}

asyncOperation((error, result) => {
    if (error) {
        console.error(error);
    } else {
        console.log(result);
    }
});
// Output (after 1 second):
// Async operation completed

// Example of using a callback with an asynchronous operation that may fail
function asyncOperationWithError(callback) {
    setTimeout(() => {
        const shouldFail = Math.random() < 0.5;
        if (shouldFail) {
            callback(new Error("Async operation failed"), null);
        } else {
            const result = "Async operation completed successfully";
            callback(null, result);
        }
    }, 1000);
}

asyncOperationWithError((error, result) => {
    if (error) {
        console.error(error);
    } else {
        console.log(result);
    }
});
// Output (after 1 second):
// Async operation completed successfully
// or
// Error: Async operation failed

// Example of using a callback with an asynchronous operation that returns multiple values
function asyncOperationWithMultipleValues(callback) {
    setTimeout(() => {
        const result1 = "Value 1";
        const result2 = "Value 2";
        callback(null, result1, result2);
    }, 1000);
}

asyncOperationWithMultipleValues((error, result1, result2) => {
    if (error) {
        console.error(error);
    } else {
        console.log(result1, result2);
    }
});
// Output (after 1 second):
// Value 1 Value 2

// Example of using a callback with an asynchronous operation that returns an array
function asyncOperationWithArray(callback) {
    setTimeout(() => {
        const result = ["Item 1", "Item 2", "Item 3"];
        callback(null, result);
    }, 1000);
}

asyncOperationWithArray((error, result) => {
    if (error) {
        console.error(error);
    } else {
        console.log(result);
    }
});
// Output (after 1 second):
// ["Item 1", "Item 2", "Item 3"]