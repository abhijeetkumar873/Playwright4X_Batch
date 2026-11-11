# `async` and `await` — ELI5 Notes for QA

## The simple idea

Some work takes time. A webpage must load, an API must reply, or a timer must finish. JavaScript should wait for that work before checking its result.

Imagine ordering food:

- You place the order.
- You wait for the food.
- When it arrives, you check that it is the right order.

In JavaScript, `async` and `await` help us write those steps in a clear order.

## What does `async` mean?

Put `async` before a function to say that the function works with Promises.

```js
async function getMessage() {
  return "Hello!";
}

getMessage().then((message) => console.log(message));
```

Even though the function returns a plain string, an `async` function automatically wraps the result in a Promise. The caller can use `.then()` or `await` to get the value.

## What does `await` mean?

Use `await` inside an `async` function to wait for a Promise to settle.

```js
function waitOneSecond() {
  return new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
}

async function runExample() {
  console.log("1. Start");
  await waitOneSecond();
  console.log("2. One second has passed");
}

runExample();
```

The messages appear in this order:

```text
1. Start
2. One second has passed
```

`await` pauses **the current async function** until the Promise settles. It does not freeze the whole JavaScript program or the browser.

## What happens when we `await`?

```js
const result = await somePromise;
```

1. JavaScript starts or receives `somePromise`.
2. The current async function pauses at `await`.
3. When the Promise fulfills, its value is put into `result`.
4. The async function continues at the next line.
5. If the Promise rejects, the `await` throws an error. Handle it with `try`/`catch`.

## A QA-style example: mock API request

This example imitates an API taking one second to respond. It is useful for learning, but it does not contact a real server.

```js
function apiRequest() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 200,
        body: { id: 1, name: "Test User" }
      });
    }, 1000);
  });
}

async function checkApiResponse() {
  console.log("Starting API check");

  const response = await apiRequest();

  console.log("Status:", response.status);
  console.log("User:", response.body.name);

  if (response.status !== 200) {
    throw new Error(`Expected status 200, got ${response.status}`);
  }

  console.log("API check passed");
}

checkApiResponse().catch((error) => {
  console.error("API check failed:", error.message);
});
```

The important part is that the code waits for `apiRequest()` before reading `response.status`. Without `await`, `response` would be a Promise rather than the response object.

## A real Playwright API test

In QA automation, Playwright's `request` fixture can send an HTTP request. Each operation that returns a Promise should be awaited before its result is checked.

```ts
import { test, expect } from "@playwright/test";

test("GET user returns a valid user", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  expect(response.status()).toBe(200);

  const user = await response.json();

  expect(user.id).toBe(1);
  expect(user.name).toBe("Leanne Graham");
});
```

Step by step:

1. `test(..., async (...) => { ... })` makes the test callback async, so it can use `await`.
2. `await request.get(...)` waits for the server response.
3. `expect(response.status()).toBe(200)` checks the HTTP status.
4. `await response.json()` waits while the response body is read and parsed.
5. The final expectations check the returned user data.

If a request or body parsing operation fails, the test fails. Playwright reports that failure in the test results.

## `try`, `catch`, and `finally`

- `try` contains the work that might fail.
- `catch` handles an error if one occurs.
- `finally` runs after success or failure, often for cleanup or a final message.

```js
async function runApiCheck() {
  try {
    const response = await apiRequest();
    console.log("API status:", response.status);
  } catch (error) {
    console.error("API check failed:", error.message);
  } finally {
    console.log("API check finished");
  }
}

runApiCheck();
```

The order is:

```text
try work → catch only if there is an error → finally in either case
```

If there is no error, `catch` is skipped. `finally` still runs. If there is an error, `catch` runs before `finally`.

## Sequential QA actions: do them one after another

Use `await` on each step when the next step depends on the previous one. For example, a test may need to log in before it opens the dashboard.

```js
async function runSequentialChecks() {
  const login = await loginUser();
  const dashboard = await loadDashboard(login.token);
  const report = await loadReport(dashboard.reportId);

  console.log(report);
}
```

This order is:

```text
login → dashboard → report
```

Each step waits for the previous result. This is correct when one step needs data from an earlier step.

## Parallel QA actions: start independent work together

If two requests do not depend on each other, `Promise.all()` can wait for both together:

```js
async function checkIndependentEndpoints(request) {
  const [usersResponse, productsResponse] = await Promise.all([
    request.get("https://example.test/api/users"),
    request.get("https://example.test/api/products")
  ]);

  console.log(usersResponse.status(), productsResponse.status());
}
```

Both requests start without waiting for the other. `Promise.all()` continues when both fulfill; it rejects if either one rejects. Replace `example.test` with the API under test before running this example.

Use sequential `await` when work depends on earlier work. Use `Promise.all()` only when tasks are independent.

## Common mistakes

### 1. Forgetting `await`

```js
const response = request.get("/api/users");
console.log(response.status());
```

`response` is a Promise here; the request has not been awaited. Correct:

```js
const response = await request.get("/api/users");
console.log(response.status());
```

### 2. Using `await` outside an async function

In ordinary JavaScript files, put `await` inside an `async` function:

```js
async function runTest() {
  const result = await doAsyncWork();
  console.log(result);
}
```

Some JavaScript environments support top-level `await`, but using an async function is a clear pattern for beginner examples and test callbacks.

### 3. Thinking `setTimeout` returns its callback's value

This does **not** wait for the timer's callback to return an object:

```js
const result = setTimeout(() => {
  return { status: 200 };
}, 1000);
```

`setTimeout` returns a timer ID. A `return` inside its callback does not return from the outer function. Wrap the timer in a Promise and resolve it after the delay:

```js
function getMockResponse() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 200 });
    }, 1000);
  });
}
```

Or use an async function to wait for a Promise-based delay:

```js
async function getMockResponse() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { status: 200 };
}
```

`Promise.resolve(setTimeout(...))` does not fix the issue: it immediately wraps the timer ID in a Promise; it does not wait for the timer.

### 4. Forgetting to handle a rejected Promise

Inside an async function, a rejected Promise awaited in `try` throws an error. Use `try`/`catch` when you need to handle it:

```js
async function check() {
  try {
    await doAsyncWork();
    console.log("Work passed");
  } catch (error) {
    console.error("Work failed:", error.message);
  }
}
```

## Quick memory guide

- **`async`**: this function returns a Promise and can use `await`.
- **`await`**: wait for a Promise's result inside this async function.
- **`try`**: run work that might fail.
- **`catch`**: handle its error.
- **`finally`**: run cleanup or final steps either way.
- **`Promise.all()`**: wait for independent tasks together.

For QA, a useful mental checklist is: **start the action, await its result, then assert what you expected.**
