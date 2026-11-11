# Callbacks and Promises — ELI5 Notes

## The big idea

Sometimes JavaScript must wait for something, such as a timer, a file, or a reply from a server. We need a way to say what should happen when that work finishes.

Think of ordering a pizza:

- A **callback** is like giving the shop your phone number and saying, “Call me when it is ready.”
- A **Promise** is like getting a numbered order ticket. The ticket tells you whether the pizza is still being made, is ready, or could not be made.

## What is a callback?

A callback is a function passed to another function so it can be called later.

```js
function greet(name, callback) {
  console.log(`Hello, ${name}!`);
  callback();
}

greet("Mia", () => {
  console.log("The greeting is finished.");
});
```

Here, the arrow function is the callback. `greet` calls it after printing the greeting.

Callbacks can also run later:

```js
setTimeout(() => {
  console.log("The timer finished.");
}, 1000);
```

The callback runs after about one second.

### Callback problem: waiting can get confusing

When several steps depend on each other, callbacks can become deeply nested:

```js
getUser((user) => {
  getOrders(user.id, (orders) => {
    getOrderDetails(orders[0], (details) => {
      console.log(details);
    });
  });
});
```

This nesting is sometimes called **callback hell**. Error handling can also become harder when every step has its own callback.

## What is a Promise?

A Promise is a JavaScript object representing work that may finish now, later, or fail.

It has three possible states:

1. **Pending** — still working.
2. **Fulfilled** — finished successfully, with a result.
3. **Rejected** — failed, with an error.

Once fulfilled or rejected, a Promise is **settled** and does not change to another state.

```js
const pizzaPromise = new Promise((resolve, reject) => {
  const pizzaIsReady = true;

  if (pizzaIsReady) {
    resolve("Pizza is ready!");
  } else {
    reject(new Error("The pizza could not be made."));
  }
});

pizzaPromise
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error.message);
  });
```

- Call `resolve(value)` when the work succeeds.
- Call `reject(error)` when the work fails.
- `.then()` handles success.
- `.catch()` handles failure.

The function passed to `new Promise(...)` starts immediately. A Promise does not itself make slow work happen in the background; it gives us a standard way to handle the result of work such as timers or network requests.

## Callback vs Promise

| Callback | Promise |
|---|---|
| A function passed to another function | An object representing a future result |
| The receiving function decides when to call it | Use `.then()`, `.catch()`, or `await` to handle the result |
| Multiple dependent callbacks can become deeply nested | Promise chains make dependent steps easier to follow |
| Success and failure handling may need separate callback arguments | Success and failure can be handled with `.then()` and `.catch()` |

Promises often use callbacks too: the functions passed to `.then()` and `.catch()` are callbacks. A Promise gives those callbacks a consistent way to handle success and failure.

## Important Promise methods

### `.then(onFulfilled, onRejected)`

Runs a function when the Promise fulfills. It can optionally take a second function for rejection, though `.catch()` is usually clearer for errors.

```js
Promise.resolve(5)
  .then((number) => number * 2)
  .then((result) => {
    console.log(result); // 10
  });
```

Each `.then()` returns a new Promise. That is why you can chain steps. Return a value to pass it to the next `.then()`.

### `.catch(onRejected)`

Handles a rejection (an error). It also catches errors thrown in an earlier `.then()`.

```js
Promise.reject(new Error("Something went wrong"))
  .catch((error) => {
    console.error(error.message); // Something went wrong
  });
```

### `.finally(onFinally)`

Runs after the Promise settles, whether it fulfilled or rejected. It is useful for cleanup, such as hiding a loading message. It does not receive the result or error.

```js
Promise.resolve("Done")
  .finally(() => {
    console.log("Finished waiting.");
  })
  .then((result) => {
    console.log(result); // Done
  });
```

### `Promise.resolve(value)` and `Promise.reject(error)`

Create an already-fulfilled or already-rejected Promise. These are useful in examples and when a function needs to return a Promise.

```js
Promise.resolve("Welcome").then(console.log);

Promise.reject(new Error("Not found"))
  .catch((error) => console.error(error.message));
```

### `Promise.all(iterable)`

Waits for **all** Promises to fulfill. The result is an array in the same order as the input. If any Promise rejects, the returned Promise rejects.

```js
const results = await Promise.all([
  Promise.resolve("User"),
  Promise.resolve("Orders")
]);

console.log(results); // ["User", "Orders"]
```

Use it when every task must succeed before continuing.

### `Promise.allSettled(iterable)`

Waits for every Promise to settle, whether fulfilled or rejected. It returns an outcome for each Promise, so one failure does not stop you from seeing the others.

```js
const outcomes = await Promise.allSettled([
  Promise.resolve("Loaded"),
  Promise.reject(new Error("Could not load"))
]);

console.log(outcomes);
// [
//   { status: "fulfilled", value: "Loaded" },
//   { status: "rejected", reason: Error("Could not load") }
// ]
```

### `Promise.race(iterable)`

Settles with the first Promise that **settles** — that means the first one to fulfill or reject.

```js
const firstOutcome = await Promise.race([
  Promise.resolve("Finished first"),
  new Promise((resolve) => setTimeout(() => resolve("Finished later"), 100))
]);

console.log(firstOutcome); // Finished first
```

### `Promise.any(iterable)`

Fulfills with the first Promise that **fulfills**. It ignores rejections unless every Promise rejects; if all reject, it rejects with an `AggregateError`.

```js
const firstSuccess = await Promise.any([
  Promise.reject(new Error("First task failed")),
  Promise.resolve("Second task worked")
]);

console.log(firstSuccess); // Second task worked
```

## Using `async` and `await`

`async` and `await` are a more readable way to work with Promises. An `async` function always returns a Promise. Use `try`/`catch` to handle errors.

```js
async function getPizza() {
  try {
    const message = await pizzaPromise;
    console.log(message);
  } catch (error) {
    console.error(error.message);
  }
}

getPizza();
```

`await` means “pause this `async` function until this Promise settles.” It does not freeze all of JavaScript.

## Which one should I use?

- Use a **callback** when an API expects one, or for a small action such as a timer callback.
- Use a **Promise** for work that finishes later and returns a result or an error.
- Use **`async`/`await`** to write Promise-based steps in a style that reads like ordinary, step-by-step code.

## Tiny memory trick

- **Callback:** “Call this function when you are done.”
- **Promise:** “Give me a result later, or tell me why it failed.”
- **`.then()`:** “What should I do if it worked?”
- **`.catch()`:** “What should I do if it failed?”
- **`.finally()`:** “Do this after it is finished either way.”
