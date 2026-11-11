// An async function always returns a promise.
// await reads the resolved value inside another async function.


function apiRequest() {
    return new Promise(function (resolve) {
        resolve({ status: 200 });
    });
}


async function runAPIRequest() {
    let response = await apiRequest();
    console.log("API status:", response.status);
}

runAPIRequest();

// // EXAMPLE 2

// function myAsyncFunction1() {
//     myDisplayFunction("Hello");
// }
// function myAsyncFunction2() {
//     myDisplayFunction("Hello");
// }
// myAsyncFunction1();
// myAsyncFunction2();

// // EXAMPLE 3

function myDisplayFunction(value) {
    console.log(value);
}
