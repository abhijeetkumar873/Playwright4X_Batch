Promise.allSettled([
    Promise.resolve("Test A Passed!"),
    Promise.reject("Test B failed"),
    Promise.resolve("Test C passed")
]).then(function (results) {
    results.forEach(function (r, i) {
        console.log("Test " + (i + 1) + ":", r.status, "-", r.value || r.reason);
    });
})

// Output:
// Test 1: fulfilled - Test A Passed!
// Test 2: rejected - Test B failed
// Test 3: fulfilled - Test C passed

// Promise.allSettled() is useful when you want to wait for all promises to settle (either fulfilled or rejected) and get their results without short-circuiting on the first rejection.

// Example of using Promise.allSettled() with async/await
async function runTests() {
    const results = await Promise.allSettled([
        Promise.resolve("Test A Passed!"),
        Promise.reject("Test B failed"),
        Promise.resolve("Test C passed")
    ]);
    results.forEach(function (r, i) {
        console.log("Test " + (i + 1) + ":", r.status, "-", r.value || r.reason);
    });
}